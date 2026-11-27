<?php
/**
 * GAZİ TUR - İletişim Formu Gönderim (SMTP)
 * cPanel hosting için PHPMailer ile SSL SMTP gönderimi.
 */

require_once __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ===== SMTP AYARLARI (Şifre dahil) =====
$SMTP_HOST     = 'mail.gazitur.com';
$SMTP_PORT     = 465;
$SMTP_SECURE   = PHPMailer::ENCRYPTION_SMTPS; // SSL
$SMTP_USER     = 'info@gazitur.com';
$SMTP_PASS     = 'Muhasebe.1.';   // E-posta hesabı şifresi
$MAIL_TO       = 'info@gazitur.com'; // Formun gönderileceği adres
// ========================================

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Geçersiz veri.']);
    exit;
}

$name        = trim($input['name'] ?? '');
$phone       = trim($input['phone'] ?? '');
$email       = trim($input['email'] ?? '');
$serviceType = trim($input['serviceType'] ?? '');
$count       = trim($input['count'] ?? '');
$district    = trim($input['district'] ?? '');
$serviceTime = trim($input['serviceTime'] ?? '');
$message     = trim($input['message'] ?? '');

if ($name === '' || $phone === '' || $serviceType === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Ad, telefon ve hizmet türü zorunludur.']);
    exit;
}

try {
    $mail = new PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host       = $SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = $SMTP_USER;
    $mail->Password   = $SMTP_PASS;
    $mail->SMTPSecure = $SMTP_SECURE;
    $mail->Port       = $SMTP_PORT;

    $mail->setFrom($SMTP_USER, 'GAZİ TUR Form');
    $mail->addAddress($MAIL_TO);
    if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $mail->addReplyTo($email);
    }

    $mail->isHTML(true);
    $mail->Subject = "[Web Sitesi] Yeni Teklif Talebi - {$name} ({$serviceType})";

    $e = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');

    $date = date('d.m.Y H:i');
    $logoUrl = 'https://gazitur.com/images/logo/ccc.webp';

    $rows = [
        ['Ad Soyad', $name],
        ['Telefon', $phone],
        ['E-Posta', $email ?: '-'],
        ['Hizmet Türü', $serviceType],
        ['Kişi / Araç Sayısı', $count ?: '-'],
        ['İlçe / Güzergah', $district ?: '-'],
        ['Servis / Vardiya Saati', $serviceTime ?: '-'],
        ['Notlar', $message ?: '-'],
    ];

    $rowsHtml = '';
    foreach ($rows as $idx => [$label, $val]) {
        $bg = ($idx % 2 === 0) ? '#ffffff' : '#fafafa';
        $rowsHtml .= '
          <tr style="background:' . $bg . ';">
            <td style="padding:11px 14px;font-weight:700;color:#b5312a;width:42%;border-bottom:1px solid #eee;">' . $e($label) . '</td>
            <td style="padding:11px 14px;color:#1f2937;border-bottom:1px solid #eee;">' . $e($val) . '</td>
          </tr>';
    }

    $mail->Body = '
    <div style="margin:0;padding:0;background:#f1f3f5;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f3f5;padding:24px 0;">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);">

              <!-- HEADER -->
              <tr>
                <td style="background:linear-gradient(135deg,#b5312a 0%,#8b1e1a 100%);padding:24px 32px;text-align:center;">
                  <img src="' . $logoUrl . '" alt="GAZİ TUR" width="130" style="display:block;margin:0 auto 10px auto;" />
                  <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">Yeni Teklif Talebi</h1>
                  <p style="margin:6px 0 0 0;color:#ffe5e5;font-size:13px;">Web Sitesi İletişim Formu</p>
                </td>
              </tr>

              <!-- BADGE -->
              <tr>
                <td style="background:#fff4ed;padding:12px 32px;border-bottom:1px solid #f3e0d5;">
                  <p style="margin:0;font-size:13px;color:#9a2a22;">
                    🌐 Bu mesaj <strong>gazitur.com</strong> web sitesindeki iletişim formu üzerinden gönderildi.
                  </p>
                </td>
              </tr>

              <!-- FORM VERILERI -->
              <tr>
                <td style="padding:20px 32px;">
                  <h2 style="margin:0 0 14px 0;font-size:16px;color:#1f2937;border-left:4px solid #b5312a;padding-left:10px;">Başvuru Bilgileri</h2>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
                    ' . $rowsHtml . '
                  </table>
                  <p style="margin:14px 0 0 0;font-size:12px;color:#6b7280;">Gönderim zamanı: ' . $date . '</p>
                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td style="background:#1f2937;padding:18px 32px;text-align:center;">
                  <p style="margin:0;color:#cbd5e1;font-size:12px;">
                    GAZİ TUR &copy; ' . date('Y') . ' &middot; Bursa Personel ve Öğrenci Taşımacılığı
                  </p>
                  <p style="margin:6px 0 0 0;color:#94a3b8;font-size:11px;">
                    <a href="https://gazitur.com" style="color:#fca5a5;text-decoration:none;">gazitur.com</a>
                    &middot; Tel: 0224 452 0009
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </div>';

    $mail->AltBody = implode("\n", [
        "[GAZİ TUR WEB SİTESİ - Yeni Teklif Talebi]",
        "",
        "Bu mesaj gazitur.com web sitesi iletişim formu üzerinden gönderildi.",
        "Gönderim zamanı: {$date}",
        "",
        "Ad Soyad: {$name}",
        "Telefon: {$phone}",
        "E-Posta: " . ($email ?: '-'),
        "Hizmet Türü: {$serviceType}",
        "Kişi / Araç Sayısı: " . ($count ?: '-'),
        "İlçe / Güzergah: " . ($district ?: '-'),
        "Servis / Vardiya Saati: " . ($serviceTime ?: '-'),
        "Notlar: " . ($message ?: '-'),
    ]);

    $mail->send();
    echo json_encode(['ok' => true]);
} catch (Exception $ex) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'E-posta gönderilemedi.']);
}
