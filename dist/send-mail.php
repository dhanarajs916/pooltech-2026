<?php
header('Content-Type: application/json; charset=UTF-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request payload']);
    exit;
}

// Honeypot anti-spam check (silent success for bots)
if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'channel' => 'php']);
    exit;
}

function safe_substr(string $str, int $maxLen): string {
    if (function_exists('mb_substr')) {
        return mb_substr($str, 0, $maxLen, 'UTF-8');
    }
    return substr($str, 0, $maxLen);
}

function safe_random_digits(): string {
    if (function_exists('random_int')) {
        return (string) random_int(1000, 9999);
    }
    return (string) mt_rand(1000, 9999);
}

function safe_random_hex(int $bytes): string {
    if (function_exists('random_bytes')) {
        return bin2hex(random_bytes($bytes));
    }
    return str_replace('.', '', uniqid('', true));
}

function clean_line($val, int $maxLen = 200): string {
    $str = trim((string)($val ?? ''));
    $str = preg_replace('/[\r\n\0]+/', ' ', $str);
    if ($str === null) {
        $str = '';
    }
    return safe_substr($str, $maxLen);
}

function clean_multiline($val, int $maxLen = 3000): string {
    $str = trim((string)($val ?? ''));
    $str = str_replace("\0", '', $str);
    return safe_substr($str, $maxLen);
}

function esc(string $val): string {
    return htmlspecialchars($val, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function load_mail_config(): array {
    $candidates = [
        dirname(__DIR__, 2) . '/pooltech-mail-config.php', // /home1/user/pooltech-mail-config.php (outside webroot)
        dirname(__DIR__) . '/pooltech-mail-config.php',    // /home1/user/public_html/pooltech-mail-config.php (outside /beta/)
        __DIR__ . '/pooltech-mail-config.php',             // /home1/user/public_html/beta/pooltech-mail-config.php (blocked by .htaccess)
    ];
    foreach ($candidates as $path) {
        if (@is_file($path) && @is_readable($path)) {
            $loaded = include $path;
            if (is_array($loaded)) {
                $loaded['_config_found'] = true;
                return $loaded;
            }
        }
    }
    return [
        '_config_found'   => false,
        'resend_api_key'  => getenv('POOLTECH_RESEND_API_KEY') ?: '',
        'smtp_host'       => getenv('POOLTECH_SMTP_HOST') ?: '',
        'smtp_port'       => (int)(getenv('POOLTECH_SMTP_PORT') ?: 465),
        'smtp_encryption' => getenv('POOLTECH_SMTP_ENCRYPTION') ?: 'ssl',
        'smtp_user'       => getenv('POOLTECH_SMTP_USER') ?: '',
        'smtp_pass'       => getenv('POOLTECH_SMTP_PASS') ?: '',
        'from_email'      => getenv('POOLTECH_SMTP_FROM') ?: '',
        'to_email'        => getenv('POOLTECH_MAIL_TO') ?: '',
    ];
}

function resend_send_mail(
    string $apiKey,
    string $fromEmail,
    string $toEmail,
    string $rawSubject,
    string $replyTo,
    string $htmlBody,
    string $plainBody,
    string &$errOut
): bool {
    if (!function_exists('curl_init')) {
        $errOut = 'cURL extension missing';
        return false;
    }
    $payload = [
        'from'    => "PoolTech Website <{$fromEmail}>",
        'to'      => [$toEmail],
        'subject' => $rawSubject,
        'html'    => $htmlBody,
        'text'    => $plainBody,
    ];
    if ($replyTo !== '') {
        $payload['reply_to'] = $replyTo;
    }

    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_HTTPHEADER     => [
            'Authorization: Bearer ' . $apiKey,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS     => json_encode($payload),
    ]);
    $resp = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);

    if ($status >= 200 && $status < 300) {
        return true;
    }
    $errOut = $curlErr !== '' ? $curlErr : "HTTP {$status}: " . safe_substr((string)$resp, 140);
    return false;
}

function smtp_read($fp): array {
    $lines = '';
    $code = 0;
    while (!feof($fp)) {
        $line = fgets($fp, 515);
        if ($line === false) {
            break;
        }
        $lines .= $line;
        if (strlen($line) >= 3) {
            $code = (int) substr($line, 0, 3);
        }
        if (strlen($line) < 4 || substr($line, 3, 1) === ' ') {
            break;
        }
    }
    return [$code, trim($lines)];
}

function smtp_expect($fp, array $expected, string $cmd, string &$lastResp): bool {
    if ($cmd !== '') {
        fwrite($fp, $cmd . "\r\n");
    }
    [$code, $resp] = smtp_read($fp);
    $lastResp = $resp;
    return in_array($code, $expected, true);
}

function smtp_send_mail(
    array $cfg,
    string $fromEmail,
    string $toEmail,
    string $encodedSubject,
    string $replyTo,
    string $boundary,
    string $plainEncodedCrlf,
    string $htmlEncodedCrlf,
    string $messageId,
    string $ehloHost,
    string &$errOut
): bool {
    $host = clean_line($cfg['smtp_host'] ?? '', 180);
    $port = (int)($cfg['smtp_port'] ?? 465);
    $enc  = strtolower(clean_line($cfg['smtp_encryption'] ?? ($port === 465 ? 'ssl' : 'tls'), 16));
    $user = clean_line($cfg['smtp_user'] ?? '', 180);
    $pass = (string)($cfg['smtp_pass'] ?? '');
    $verifyPeerName = array_key_exists('smtp_verify_peer_name', $cfg) ? (bool)$cfg['smtp_verify_peer_name'] : true;

    if ($host === '' || $port <= 0 || $user === '' || $pass === '') {
        $errOut = 'Incomplete SMTP configuration';
        return false;
    }

    $remote = ($enc === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer'      => true,
            'verify_peer_name' => $verifyPeerName,
        ],
    ]);

    $fp = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        $errOut = "Connect failed ({$errno}): {$errstr}";
        return false;
    }
    stream_set_timeout($fp, 15);

    $ok = false;
    $lastResp = '';
    do {
        if (!smtp_expect($fp, [220], '', $lastResp)) { $errOut = "Greeting: {$lastResp}"; break; }
        if (!smtp_expect($fp, [250], "EHLO {$ehloHost}", $lastResp)) { $errOut = "EHLO: {$lastResp}"; break; }

        if ($enc === 'tls') {
            if (!smtp_expect($fp, [220], 'STARTTLS', $lastResp)) { $errOut = "STARTTLS: {$lastResp}"; break; }
            $crypto = defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT')
                ? (STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)
                : STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
            if (!@stream_socket_enable_crypto($fp, true, $crypto)) { $errOut = 'TLS handshake failed'; break; }
            if (!smtp_expect($fp, [250], "EHLO {$ehloHost}", $lastResp)) { $errOut = "EHLO2: {$lastResp}"; break; }
        }

        if (!smtp_expect($fp, [334], 'AUTH LOGIN', $lastResp)) { $errOut = "AUTH: {$lastResp}"; break; }
        if (!smtp_expect($fp, [334], base64_encode($user), $lastResp)) { $errOut = "USER: {$lastResp}"; break; }
        if (!smtp_expect($fp, [235], base64_encode($pass), $lastResp)) { $errOut = "PASS: {$lastResp}"; break; }

        if (!smtp_expect($fp, [250], "MAIL FROM:<{$fromEmail}>", $lastResp)) { $errOut = "MAIL FROM: {$lastResp}"; break; }
        if (!smtp_expect($fp, [250, 251], "RCPT TO:<{$toEmail}>", $lastResp)) { $errOut = "RCPT TO: {$lastResp}"; break; }
        if (!smtp_expect($fp, [354], 'DATA', $lastResp)) { $errOut = "DATA: {$lastResp}"; break; }

        $smtpHeaders = [
            'Date: ' . gmdate('r'),
            "From: PoolTech Website <{$fromEmail}>",
            "To: PoolTech Admin <{$toEmail}>",
            "Subject: {$encodedSubject}",
            "Message-ID: {$messageId}",
            'MIME-Version: 1.0',
            "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
        ];
        if ($replyTo !== '') {
            $smtpHeaders[] = "Reply-To: {$replyTo}";
        }

        $bodyCrlf = "--{$boundary}\r\n"
            . "Content-Type: text/plain; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . $plainEncodedCrlf . "\r\n"
            . "--{$boundary}\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . $htmlEncodedCrlf . "\r\n"
            . "--{$boundary}--\r\n";

        $fullData = implode("\r\n", $smtpHeaders) . "\r\n\r\n" . $bodyCrlf;
        $stuffed  = preg_replace('/^\./m', '..', $fullData) ?? $fullData;

        fwrite($fp, $stuffed . "\r\n.\r\n");
        [$dataCode, $dataResp] = smtp_read($fp);
        if ($dataCode !== 250) {
            $errOut = "END DATA: {$dataResp}";
            break;
        }

        fwrite($fp, "QUIT\r\n");
        $ok = true;
    } while (false);

    fclose($fp);
    return $ok;
}

try {
    $formType = clean_line($data['formType'] ?? 'Website Inquiry', 80);
    $refId    = clean_line($data['refId'] ?? ('PT-' . gmdate('Ymd') . '-' . safe_random_digits()), 40);
    $name     = clean_line($data['name'] ?? '', 120);
    $phone    = clean_line($data['phone'] ?? '', 40);
    $email    = clean_line($data['email'] ?? '', 160);
    $company  = clean_line($data['company'] ?? '', 140);
    $region   = clean_line($data['region'] ?? 'Oman', 40);
    $service  = clean_line($data['service'] ?? 'General Consultation', 160);
    $siteNote = clean_line($data['siteNote'] ?? '', 250);
    $message  = clean_multiline($data['message'] ?? '', 3000);

    $phoneDigits = preg_replace('/\D+/', '', $phone) ?? '';
    if ($name === '' || strlen($phoneDigits) < 7) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Valid name and phone number are required.']);
        exit;
    }

    if ($email !== '') {
        $emailValid = function_exists('filter_var')
            ? (filter_var($email, FILTER_VALIDATE_EMAIL) !== false)
            : (preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email) === 1);
        if (!$emailValid) {
            http_response_code(422);
            echo json_encode(['ok' => false, 'error' => 'Invalid email address format.']);
            exit;
        }
    }

    $cfg = load_mail_config();
    $recipient = clean_line($cfg['to_email'] ?? '', 160);
    if ($recipient === '' || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
        $recipient = 'dhanarajsmailbox@gmail.com';
    }

    $rawSubject = "PoolTech {$formType}: {$service} ({$region}) [{$refId}]";
    $encodedSubject = '=?UTF-8?B?' . base64_encode($rawSubject) . '?=';
    $submittedUtc = gmdate('d M Y, H:i') . ' UTC';

    // Plain-text fallback
    $textLines = [
        'POOLTECH INTERNATIONAL — NEW ENQUIRY',
        '====================================================',
        "Reference ID:     {$refId}",
        "Submitted:        {$submittedUtc}",
        "Source Form:      {$formType}",
        "Preferred Region: {$region}",
        "Service Topic:    {$service}",
        "Name:             {$name}",
        "Phone / WhatsApp: {$phone}",
    ];

    if ($email !== '') {
        $textLines[] = "Email:            {$email}";
    }
    if ($company !== '') {
        $textLines[] = "Company:          {$company}";
    }
    if ($siteNote !== '') {
        $textLines[] = "City & Time Note: {$siteNote}";
    }
    if ($message !== '') {
        $textLines[] = '';
        $textLines[] = 'Project Details / Message:';
        $textLines[] = $message;
    }
    $textLines[] = '';
    $textLines[] = 'Oman HQ: +968 9764 3424 | India Office: +91 977 816 4809';
    $plainBody = implode("\n", $textLines);

    // Sanitize host and path for email logo asset URL & sender domain
    $rawHost = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)($_SERVER['HTTP_HOST'] ?? 'pooltechoman.com')) ?? 'pooltechoman.com';
    if ($rawHost === '' || strpos($rawHost, '.') === false) {
        $rawHost = 'pooltechoman.com';
    }
    $rootHost = preg_replace('/^www\./i', '', $rawHost) ?: 'pooltechoman.com';

    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443');
    $scheme = $isHttps ? 'https' : 'http';
    $scriptDir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
    if ($scriptDir === '/') {
        $scriptDir = '';
    }
    $logoUrl = "{$scheme}://{$rawHost}{$scriptDir}/assets/pooltech/logo_horizontal_dark.png";

    $defaultFrom = (stripos($rootHost, 'pooltechoman.com') !== false)
        ? 'service@pooltechoman.com'
        : "noreply@{$rootHost}";
    $configuredFrom = clean_line($cfg['from_email'] ?? '', 160);
    if ($configuredFrom === '' && !empty($cfg['smtp_user']) && filter_var($cfg['smtp_user'], FILTER_VALIDATE_EMAIL)) {
        $configuredFrom = clean_line($cfg['smtp_user'], 160);
    }
    $fromEmail = ($configuredFrom !== '' && filter_var($configuredFrom, FILTER_VALIDATE_EMAIL))
        ? $configuredFrom
        : $defaultFrom;

    // Safe link targets
    $telClean = preg_replace('/[^0-9+]/', '', $phone) ?? '';
    $waDigits = preg_replace('/[^0-9]/', '', $phone) ?? '';
    $telHref = $telClean !== '' ? "tel:{$telClean}" : '#';
    $waHref = strlen($waDigits) >= 7 ? "https://wa.me/{$waDigits}" : '#';

    $regionLabel = strcasecmp($region, 'India') === 0
        ? 'India (Kerala & Nationwide)'
        : 'Oman (Muscat & Nationwide)';

    $detailRows = [
        ['Client Name', '<strong style="color:#0F172A;">' . esc($name) . '</strong>'],
        ['Phone / WhatsApp', '<a href="' . esc($telHref) . '" style="color:#005A9C;font-weight:600;text-decoration:none;">' . esc($phone) . '</a>'],
    ];

    if ($email !== '') {
        $detailRows[] = ['Email Address', '<a href="mailto:' . esc($email) . '" style="color:#005A9C;font-weight:600;text-decoration:none;">' . esc($email) . '</a>'];
    }
    if ($company !== '') {
        $detailRows[] = ['Company / Organization', esc($company)];
    }
    $detailRows[] = ['Preferred Office', esc($regionLabel)];
    if ($siteNote !== '') {
        $detailRows[] = ['City &amp; Preferred Time', esc($siteNote)];
    }
    $detailRows[] = ['Enquiry Channel', esc($formType)];

    $rowsMarkup = '';
    foreach ($detailRows as $idx => $row) {
        $bg = ($idx % 2 === 0) ? '#F8FBFF' : '#FFFFFF';
        $rowsMarkup .= '
      <tr>
        <td style="width:38%;padding:12px 16px;font-size:13px;line-height:1.45;color:#475569;font-weight:600;background-color:' . $bg . ';border-bottom:1px solid #E2F1FC;vertical-align:top;">' . $row[0] . '</td>
        <td style="width:62%;padding:12px 16px;font-size:14px;line-height:1.45;color:#0F172A;background-color:' . $bg . ';border-bottom:1px solid #E2F1FC;vertical-align:top;">' . $row[1] . '</td>
      </tr>';
    }

    $messageSection = '';
    if ($message !== '') {
        $messageHtml = nl2br(esc($message), false);
        $messageSection = '
      <tr>
        <td style="padding:0 28px 24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FBFF;border:1px solid #CFE8FA;border-radius:12px;">
            <tr>
              <td style="padding:16px 18px;">
                <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#008CE6;">Project Details &amp; Message</p>
                <p style="margin:0;font-size:14px;line-height:1.65;color:#1E293B;">' . $messageHtml . '</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>';
    }

    $replyBtnHtml = '';
    if ($email !== '') {
        $replySubject = rawurlencode("Re: PoolTech {$service} ({$refId})");
        $replyBtnHtml = '
      <td style="padding:4px 6px;">
        <a href="mailto:' . esc($email) . '?subject=' . esc($replySubject) . '" style="display:inline-block;padding:11px 18px;background-color:#04284D;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">Reply via Email</a>
      </td>';
    }

    $year = gmdate('Y');
    $htmlBody = '<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PoolTech Enquiry ' . esc($refId) . '</title>
</head>
<body style="margin:0;padding:0;background-color:#EAF6FF;font-family:\'Plus Jakarta Sans\',\'Poppins\',\'Segoe UI\',Arial,sans-serif;color:#1E293B;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EAF6FF;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;width:100%;background-color:#FFFFFF;border-radius:18px;overflow:hidden;border:1px solid #CBE7FB;">
          <tr>
            <td style="background:#04284D;background:linear-gradient(135deg,#04284D 0%,#005A9C 55%,#008CE6 100%);padding:26px 28px 24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="' . esc($logoUrl) . '" alt="PoolTech International" width="175" style="display:block;max-width:175px;height:auto;border:0;color:#FFFFFF;font-size:18px;font-weight:700;" />
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.28);color:#E0F2FE;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;">' . esc($region) . ' Desk</span>
                  </td>
                </tr>
              </table>
              <p style="margin:20px 0 4px 0;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#7DD3FC;">' . esc($formType) . '</p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">New Swimming Pool Enquiry Received</h1>
              <p style="margin:8px 0 0 0;font-size:13px;color:#BAE6FD;">Reference: <strong style="color:#FFFFFF;">' . esc($refId) . '</strong> &bull; ' . esc($submittedUtc) . '</p>
            </td>
          </tr>
          <tr>
            <td style="height:5px;background-color:#008CE6;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:24px 28px 18px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F0F8FF;border:1px solid #CBE7FB;border-left:4px solid #008CE6;border-radius:10px;">
                <tr>
                  <td style="padding:15px 18px;">
                    <p style="margin:0 0 4px 0;font-size:11px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:#008CE6;">Requested Service</p>
                    <p style="margin:0;font-size:17px;line-height:1.35;font-weight:700;color:#005A9C;">' . esc($service) . '</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 22px 28px;">
              <p style="margin:0 0 10px 0;font-size:12px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:#0F172A;">Enquiry Details</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #D9EEFC;border-radius:12px;overflow:hidden;border-collapse:separate;">' . $rowsMarkup . '</table>
            </td>
          </tr>' . $messageSection . '
          <tr>
            <td style="padding:0 28px 28px 28px;" align="left">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:4px 6px 4px 0;">
                    <a href="' . esc($telHref) . '" style="display:inline-block;padding:11px 18px;background-color:#008CE6;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">Call Client</a>
                  </td>
                  <td style="padding:4px 6px;">
                    <a href="' . esc($waHref) . '" style="display:inline-block;padding:11px 18px;background-color:#0D9488;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">WhatsApp</a>
                  </td>' . $replyBtnHtml . '
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#F4FAFF;border-top:1px solid #D9EEFC;padding:22px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width:50%;padding-right:12px;vertical-align:top;">
                    <p style="margin:0 0 4px 0;font-size:12px;font-weight:700;color:#005A9C;">Oman Headquarters</p>
                    <p style="margin:0;font-size:12px;line-height:1.5;color:#475569;">P.O. Box 3176, PC 111 Seeb, Ruwi, Muscat<br />+968 9764 3424</p>
                  </td>
                  <td style="width:50%;padding-left:12px;vertical-align:top;">
                    <p style="margin:0 0 4px 0;font-size:12px;font-weight:700;color:#005A9C;">India Office (Swimsolve PoolTech)</p>
                    <p style="margin:0;font-size:12px;line-height:1.5;color:#475569;">Bose Nagar, Kadavanthra, Kochi - 682020<br />+91 977 816 4809</p>
                  </td>
                </tr>
              </table>
              <p style="margin:16px 0 0 0;padding-top:12px;border-top:1px solid #DCEEFF;font-size:11px;color:#64748B;">&copy; ' . $year . ' PoolTech International &bull; service@pooltechoman.com</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>';

    $boundary = 'pt_' . safe_random_hex(12);
    $messageId = '<' . safe_random_hex(8) . '@' . $rootHost . '>';

    // 1. Resend HTTPS API (works over port 443 even if SMTP ports 465/587 are firewalled)
    if (!empty($cfg['resend_api_key'])) {
        $resendErr = '';
        if (resend_send_mail((string)$cfg['resend_api_key'], $fromEmail, $recipient, $rawSubject, $email, $htmlBody, $plainBody, $resendErr)) {
            echo json_encode(['ok' => true, 'channel' => 'resend', 'refId' => $refId]);
            exit;
        }
        http_response_code(502);
        echo json_encode(['ok' => false, 'error' => "Resend failed: {$resendErr}"]);
        exit;
    }

    // 2. Authenticated SMTP when configured
    if (!empty($cfg['smtp_host']) && !empty($cfg['smtp_user']) && !empty($cfg['smtp_pass'])) {
        $plainCrlf = chunk_split(base64_encode($plainBody), 76, "\r\n");
        $htmlCrlf  = chunk_split(base64_encode($htmlBody), 76, "\r\n");
        $smtpErr = '';

        $smtpSent = smtp_send_mail(
            $cfg,
            $fromEmail,
            $recipient,
            $encodedSubject,
            $email,
            $boundary,
            $plainCrlf,
            $htmlCrlf,
            $messageId,
            $rootHost,
            $smtpErr
        );

        if ($smtpSent) {
            echo json_encode(['ok' => true, 'channel' => 'smtp', 'refId' => $refId]);
            exit;
        }

        http_response_code(502);
        echo json_encode(['ok' => false, 'error' => "SMTP delivery failed: {$smtpErr}"]);
        exit;
    }

    // 3. Fallback to native PHP mail() if enabled on the host
    if (!function_exists('mail')) {
        http_response_code(502);
        echo json_encode([
            'ok' => false,
            'error' => !empty($cfg['_config_found'])
                ? 'pooltech-mail-config.php loaded, but SMTP/Resend keys are empty'
                : 'PHP mail() is disabled on host and pooltech-mail-config.php was not found',
        ]);
        exit;
    }

    $headers = [
        'MIME-Version: 1.0',
        "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
        "From: PoolTech Website <{$fromEmail}>",
        "Message-ID: {$messageId}",
    ];

    if ($email !== '') {
        $headers[] = "Reply-To: {$email}";
    }

    $plainEncoded = chunk_split(base64_encode($plainBody), 76, "\n");
    $htmlEncoded  = chunk_split(base64_encode($htmlBody), 76, "\n");

    $multipartBody = "--{$boundary}\n"
        . "Content-Type: text/plain; charset=UTF-8\n"
        . "Content-Transfer-Encoding: base64\n\n"
        . $plainEncoded . "\n"
        . "--{$boundary}\n"
        . "Content-Type: text/html; charset=UTF-8\n"
        . "Content-Transfer-Encoding: base64\n\n"
        . $htmlEncoded . "\n"
        . "--{$boundary}--\n";

    $headerStr = implode("\n", $headers);
    $sent = @mail($recipient, $encodedSubject, $multipartBody, $headerStr, "-f{$fromEmail}");

    if (!$sent) {
        $sent = @mail($recipient, $encodedSubject, $multipartBody, $headerStr);
    }

    if (!$sent) {
        http_response_code(502);
        echo json_encode(['ok' => false, 'error' => 'Mail relay unavailable on host']);
        exit;
    }

    echo json_encode(['ok' => true, 'channel' => 'php', 'refId' => $refId]);
} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Server mailer error']);
}
