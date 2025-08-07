<?php 

include 'adminlatest/config.php';
include 'assets/plugins/phpmailer/PHPMailer.php';
include 'assets/plugins/phpmailer/SMTP.php';
include 'assets/plugins/phpmailer/Exception.php';



//$_POST['a']='nonverified_check';
//$_POST['a']='vemail_send';


if (isset($_POST['a']) && $_POST['a']=='nonverified_check') {
	$sql=mysqli_query($con, 'select * from users where email="'.$_POST['email'].'" AND email_verified=0');
	if (mysqli_num_rows($sql)>0) echo 'found'; else echo 'notfound'.$_POST['email'];
}


if (isset($_POST['a']) && $_POST['a']=='vemail_send') {

	$tpl=file_get_contents('adminlatest/resources/views/user/verification_email.blade.php');
//	echo 'vemail_send';
	$sql=mysqli_query($con, 'select * from users where email="'.$_POST['email'].'" AND email_verified=0');
	if (mysqli_num_rows($sql)>0) {
		$re=mysqli_fetch_assoc($sql);
		$tpl=str_replace('{{ url('."'/'".') }}/auth/emailverify/{{ $email_verification_code }}',"https://superadmin.teamplayerhr.com/auth/emailverify/".$re['email_verification_code'],$tpl);
		$tpl=str_replace('{{ url('."'/'".') }}',"https://superadmin.teamplayerhr.com",$tpl);
		$tpl=str_replace("@include('email_footer')","",$tpl);
		// https://superadmin.teamplayerhr.com/auth/emailverify/$2y$10$lIu2HNdPEOX3douOw0IwTOxYKLWtZPcuh9xmsufhuXhaECBs9VEbi
		// echo $tpl;
		//send email

$mail = new PHPMailer\PHPMailer\PHPMailer(false); //Create an instance; passing `true` enables exceptions
try {
    //Server settings
//    $mail->SMTPDebug = PHPMailer\PHPMailer\SMTP::DEBUG_SERVER;                      //Enable verbose debug output
//  $mail->isSMTP();
    $mail->IsMail();
//  $mail->SMTPDebug = 2;                                        
    $mail->Host       = $CFG['MAIL_HOST'];                     //Set the SMTP server to send through
    $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
    $mail->Username   = $CFG['MAIL_USERNAME'];                     //SMTP username
    $mail->Password   = $CFG['MAIL_PASSWORD'];                               //SMTP password
    $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;            //Enable implicit TLS encryption
    $mail->Port       = $CFG['MAIL_PORT'];                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`

    //Recipients
    $mail->setFrom($CFG['MAIL_FROM_ADDRESS'], $CFG['MAIL_FROM_NAME']);
    $mail->addAddress($_POST['email'], '');     //Add a recipient

    //Content
    $mail->isHTML(true);                                  //Set email format to HTML
    $mail->Subject = 'Team Player HR - Please verify your email address';
    $mail->Body = $tpl;
    $mail->send();
    echo 'sent!';
} catch (Exception $e) {
    echo "notsent";// {$mail->ErrorInfo}";
}
	} else { echo 'alreadyverified';}
}

?>