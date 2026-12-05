import express from "express";
import cors from "cors";

const app = express();
const port = 8000;
const mailgunDomain = process.env.MAILGUN_EMAIL_DOMAIN;
const mailgunKey = process.env.MAILGUN_API_KEY;

// Allow responses to be handled in the frontend
app.use(cors({ origin: process.env.FRONTEND_URL }));

// if (!mailgunDomain) {
//   throw new Error("Mailgun domain was not set in .env.local");
// }
// if (!mailgunKey) {
//   throw new Error("Mailgun API key was not set in .env.local");
// }

const welcomeEmailContent = `
  <h1>Welcome to the DEV@DEAKIN Newsletter</h1>
  <p>New content coming soon....</p>
`;

async function sendEmail(email) {
  const emailData = new FormData();
  emailData.append(
    "from",
    `DEV@DEAKIN Newsletter <deakindev@${mailgunDomain}>`,
  );
  emailData.append("to", email);
  emailData.append("subject", "Welcome to the DEV@DEAKIN Newsletter!");
  emailData.append("html", welcomeEmailContent);

  try {
    const res = await fetch(
      `https://api.mailgun.net/v3/${mailgunDomain}/messages`,
      {
        method: "POST",
        headers: {
          Authorization:
            "Basic " + Buffer.from(`api:${mailgunKey}`).toString("base64"),
        },
        body: emailData,
      },
    );
    const response = await res.text();
    console.log(`Mailgun response code: ${res.status}`);

    if (res.status != 200) {
      return {
        isSuccess: false,
        error: `An error occured while sending email with Mailgun: ${response}`,
      };
    }
    console.log("Successfully sent email with Mailgun");
    console.log(`Mailgun success response: ${response}`);

    return { isSuccess: true, error: null };
  } catch (error) {
    return {
      isSuccess: false,
      error: `An unexpected error occured while sending email with Mailgun: ${error}`,
    };
  }
}

app.use(express.json());

app.post("/newsletter-signup", async (req, res) => {
  if (!req.body.email)
    return res
      .status(400)
      .send({ isSuccess: false, error: "Please provide an email" });

  const result = await sendEmail(req.body.email);

  if (!result.isSuccess) {
    console.log(result.error);
    return res.status(500).send(result);
  }

  return res.status(200).send(result);
});

app.listen(port, () => {
  console.log(`DEV@Deakin server started on port ${port}`);
});
