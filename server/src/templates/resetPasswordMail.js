const resetPasswordMail = (resetUrl) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset Your Password</title>
</head>

<body
  style="
    margin:0;
    padding:40px 15px;
    background:#f7f5fc;
    font-family:Arial,Helvetica,sans-serif;
    color:#1e293b;
  "
>

<table width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td align="center">

      <!-- Main Container -->
      <table
        width="600"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="
          max-width:600px;
          width:100%;
          background:#ffffff;
          border-radius:18px;
          overflow:hidden;
          box-shadow:0 10px 35px rgba(89,40,201,0.12);
        "
      >

        <!-- ================= HEADER ================= -->

        <tr>
          <td
            style="
              background:linear-gradient(135deg,#5928c9 0%,#7445d4 100%);
              padding:38px 30px;
              text-align:center;
            "
          >

            <!-- Logo -->
            <div
              style="
                width:58px;
                height:58px;
                line-height:58px;
                margin:0 auto 18px;
                background:#ffffff;
                color:#5928c9;
                border-radius:16px;
                font-size:25px;
                font-weight:bold;
              "
            >
              L
            </div>

            <h1
              style="
                margin:0;
                color:#ffffff;
                font-size:28px;
                font-weight:700;
                letter-spacing:-0.5px;
              "
            >
              LMS Management
            </h1>

            <p
              style="
                margin:10px 0 0;
                color:#e9ddff;
                font-size:14px;
              "
            >
              Learning Management System
            </p>

          </td>
        </tr>


        <!-- ================= BODY ================= -->

        <tr>
          <td style="padding:42px 40px;">

            <!-- Security Icon -->

            <div
              style="
                width:54px;
                height:54px;
                line-height:54px;
                text-align:center;
                background:#f0eaff;
                border-radius:15px;
                color:#5928c9;
                font-size:24px;
                margin-bottom:20px;
              "
            >
              🔐
            </div>


            <h2
              style="
                margin:0 0 15px;
                color:#111827;
                font-size:23px;
              "
            >
              Reset Your Password
            </h2>


            <p
              style="
                margin:0;
                color:#64748b;
                font-size:15px;
                line-height:27px;
              "
            >
              We received a request to reset the password
              for your
              <strong style="color:#5928c9;">
                LMS Management
              </strong>
              account.
              <br>
              Click the button below to create a new password.
            </p>


            <!-- Reset Action Box -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="margin-top:28px;"
            >
              <tr>
                <td
                  style="
                    background:#f7f3ff;
                    border:1px solid #e9ddff;
                    border-radius:12px;
                    padding:20px;
                    text-align:center;
                  "
                >

                  <p
                    style="
                      margin:0 0 16px;
                      color:#475569;
                      font-size:13px;
                    "
                  >
                    Use the button below to securely reset your password.
                  </p>

                  <a
                    href="${resetUrl}"
                    style="
                      background:#5928c9;
                      color:#ffffff;
                      text-decoration:none;
                      padding:15px 38px;
                      border-radius:10px;
                      font-size:15px;
                      font-weight:bold;
                      display:inline-block;
                      box-shadow:0 6px 15px rgba(89,40,201,0.25);
                    "
                  >
                    Reset Password&nbsp; →
                  </a>

                </td>
              </tr>
            </table>


            <!-- Expiry Notice -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="margin-top:25px;"
            >
              <tr>

                <td width="45" valign="top">
                  <div
                    style="
                      width:36px;
                      height:36px;
                      line-height:36px;
                      text-align:center;
                      background:#fef3c7;
                      border-radius:9px;
                      font-size:16px;
                    "
                  >
                    ⏱
                  </div>
                </td>

                <td valign="middle">

                  <p
                    style="
                      margin:0;
                      color:#475569;
                      font-size:13px;
                      line-height:20px;
                    "
                  >
                    This password reset link will expire in
                    <strong style="color:#5928c9;">
                      15 minutes
                    </strong>.
                  </p>

                </td>

              </tr>
            </table>


            <!-- Security Notice -->

            <div
              style="
                margin-top:25px;
                padding:18px 20px;
                background:#f8fafc;
                border-radius:10px;
                border:1px solid #e2e8f0;
              "
            >

              <p
                style="
                  margin:0;
                  color:#64748b;
                  font-size:13px;
                  line-height:22px;
                "
              >
                <strong style="color:#334155;">
                  Didn't request this?
                </strong>
                <br>
                You can safely ignore this email.
                Your password will remain unchanged.
              </p>

            </div>


            <!-- Divider -->

            <div
              style="
                height:1px;
                background:#f1f5f9;
                margin:32px 0 25px;
              "
            ></div>


            <p
              style="
                margin:0;
                color:#94a3b8;
                font-size:12px;
                line-height:20px;
                text-align:center;
              "
            >
              For your security, never share your password
              or password reset link with anyone.
            </p>

          </td>
        </tr>


        <!-- ================= FOOTER ================= -->

        <tr>
          <td
            style="
              background:#171126;
              padding:28px 25px;
              text-align:center;
            "
          >

            <p
              style="
                margin:0;
                color:#ffffff;
                font-size:14px;
                font-weight:bold;
              "
            >
              LMS Management
            </p>

            <p
              style="
                margin:8px 0 0;
                color:#a78bfa;
                font-size:12px;
              "
            >
              Learn • Manage • Grow
            </p>

            <div
              style="
                height:1px;
                background:#30264a;
                margin:20px 0;
              "
            ></div>

            <p
              style="
                margin:0;
                color:#9ca3af;
                font-size:12px;
                line-height:20px;
              "
            >
              © ${new Date().getFullYear()} LMS Management.
              All Rights Reserved.
            </p>

            <p
              style="
                margin:6px 0 0;
                color:#6b7280;
                font-size:11px;
              "
            >
              This is an automated email. Please do not reply.
            </p>

          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>

</body>
</html>
  `;
};

export default resetPasswordMail;
