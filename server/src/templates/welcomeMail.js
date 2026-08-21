const welcomeEmail = (name, loginUrl) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to LMS Management</title>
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
                font-size:26px;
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

            <h2
              style="
                margin:0 0 15px;
                color:#111827;
                font-size:23px;
              "
            >
              Hi ${name}, 👋
            </h2>

            <p
              style="
                margin:0;
                color:#64748b;
                font-size:15px;
                line-height:27px;
              "
            >
              Welcome to
              <strong style="color:#5928c9;">
                LMS Management System
              </strong>
              !
              <br>
              Your account has been created successfully.
              You can now sign in and start managing your LMS account.
            </p>


            <!-- Account Created Badge -->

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
                    padding:18px 20px;
                  "
                >

                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>

                      <td width="45">
                        <div
                          style="
                            width:38px;
                            height:38px;
                            line-height:38px;
                            text-align:center;
                            background:#ede9fe;
                            border-radius:10px;
                            color:#5928c9;
                            font-size:18px;
                          "
                        >
                          ✓
                        </div>
                      </td>

                      <td>
                        <p
                          style="
                            margin:0;
                            color:#5928c9;
                            font-size:14px;
                            font-weight:bold;
                          "
                        >
                          Account Created Successfully
                        </p>

                        <p
                          style="
                            margin:5px 0 0;
                            color:#64748b;
                            font-size:12px;
                          "
                        >
                          Your LMS account is ready to use.
                        </p>
                      </td>

                    </tr>
                  </table>

                </td>
              </tr>
            </table>


            <!-- Login Button -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
            >
              <tr>
                <td
                  align="center"
                  style="padding:32px 0 25px;"
                >

                  <a
                    href="${loginUrl}"
                    style="
                      background:#5928c9;
                      color:#ffffff;
                      padding:15px 38px;
                      border-radius:10px;
                      text-decoration:none;
                      font-size:15px;
                      font-weight:bold;
                      display:inline-block;
                      box-shadow:0 6px 15px rgba(89,40,201,0.25);
                    "
                  >
                    Login to LMS&nbsp; →
                  </a>

                </td>
              </tr>
            </table>


            <!-- Security Note -->

            <p
              style="
                margin:10px 0 0;
                color:#94a3b8;
                font-size:12px;
                line-height:21px;
                text-align:center;
              "
            >
              If you did not expect this account,
              please contact your LMS administrator.
            </p>


            <!-- Closing -->

            <div
              style="
                margin-top:32px;
                padding-top:25px;
                border-top:1px solid #f1f5f9;
              "
            >

              <p
                style="
                  margin:0;
                  color:#64748b;
                  font-size:14px;
                  line-height:24px;
                "
              >
                Thank you for choosing
                <strong style="color:#5928c9;">
                  LMS Management System
                </strong>.
                <br>
                We're happy to have you with us. 💜
              </p>

            </div>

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

export default welcomeEmail;
