<?php
require 'config.php';
if (isset($_SESSION['login'])) {
    header("Location: dashboard.php");
    exit;
}

$error = false;
if (isset($_POST['login'])) {
    $username = mysqli_real_escape_string($conn, $_POST['username']);
    $password = mysqli_real_escape_string($conn, $_POST['password']);

    $result = mysqli_query($conn, "SELECT * FROM users WHERE username = '$username' AND password = '$password'");
    
    if (mysqli_num_rows($result) === 1) {
        $row = mysqli_fetch_assoc($result);
        $_SESSION['login'] = true;
        $_SESSION['role'] = $row['role'];
        $_SESSION['username'] = $row['username'];
        header("Location: dashboard.php");
        exit;
    }
    $error = true;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - SMK Pelita</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body {
            /* Using a generic school background to match the style */
            background-image: url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
            background-size: cover;
            background-position: center;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .login-card {
            background: #ffffff;
            padding: 40px;
            width: 100%;
            max-width: 450px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
        .login-title {
            text-align: center;
            margin-bottom: 30px;
            font-weight: 400;
            font-size: 24px;
        }
        .form-control {
            padding: 12px 15px;
            margin-bottom: 20px;
            border-radius: 4px;
        }
        .form-control:focus {
            box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
        }
        .btn-login {
            width: 100%;
            padding: 12px;
            background-color: #0d6efd;
            border: none;
            font-size: 16px;
            border-radius: 4px;
        }
        .footer-text {
            text-align: center;
            margin-top: 30px;
            font-size: 13px;
            color: #6c757d;
        }
    </style>
</head>
<body>

    <div class="login-card">
        <h2 class="login-title">Login SMK Pelita</h2>
        
        <?php if($error) : ?>
            <div class="alert alert-danger p-2 text-center" role="alert">
                Username atau Password salah!
            </div>
        <?php endif; ?>

        <form action="" method="post">
            <div class="mb-3">
                <input type="text" name="username" class="form-control" placeholder="Username" required autofocus>
            </div>
            <div class="mb-3">
                <input type="password" name="password" class="form-control" placeholder="Password" required>
            </div>
            <button type="submit" name="login" class="btn btn-primary btn-login">Login</button>
        </form>
        <div class="footer-text">
            Copyright &copy; SMK Pelita 2022
        </div>
    </div>

</body>
</html>
