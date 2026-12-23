import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/grid-lines";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/links";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "/projects/heart-disease-prediction",
  "Heart Disease Prediction case study",
  "How I built a web app that estimates heart disease risk from 13 clinical readings, with 84% accuracy on unseen records.",
);

const details = [
  ["Role", "Solo final-year project"],
  ["Defended", "July 2026"],
  ["Built with", "Python, scikit-learn, Flask"],
  ["Data", "920 records, UCI dataset"],
];

const built = [
  "Cleaned and scaled a 920-record dataset drawn from four hospitals",
  "Trained and compared four models, then tuned the chosen one",
  "A form that checks every value before it reaches the model",
  "Low, moderate and high risk bands, with the readings that drove the result",
  "Prediction history, a printable report and a JSON API",
];

const models = [
  ["Random Forest (chosen)", "84.2%", "82.1%"],
  ["Support Vector Machine", "84.2%", "82.5%"],
  ["Logistic Regression", "83.7%", "81.8%"],
  ["Decision Tree", "78.8%", "72.2%"],
];

export default function HeartDiseasePage() {
  return (
    <>
      <main id="main">
        <section className="page-top has-lines before-slant">
          <GridLines from="top" />
          <div className="wrap">
            <div className="page-title">
              <Link className="link" href="/projects">
                All projects
              </Link>
              <h1>Heart Disease Prediction</h1>
              <p className="lead muted">
                A web app that estimates a patient’s heart disease risk from 13 clinical readings.
              </p>
              <ButtonLink
                href="https://github.com/suipebrandon/Heart-Disease-Project"
                icon="external"
              >
                View the code
              </ButtonLink>
            </div>
            <div className="framed">
              <Image
                src="/images/heart.webp"
                alt="The risk assessment form"
                width={1440}
                height={960}
                preload
              />
            </div>
            <div className="meta">
              {details.map(([label, value]) => (
                <div key={label}>
                  <p className="label muted">{label}</p>
                  {value}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section slant before-slant">
          <div className="wrap">
            <div className="case-row">
              <h2>The problem</h2>
              <p className="lead">
                Heart disease risk depends on many readings at once, and they are hard to weigh by
                eye. I wanted a tool that takes the numbers a clinic already collects and returns a
                clear risk level with the reasons behind it.
              </p>
            </div>
            <div className="case-row">
              <h2>What I built</h2>
              <ul>
                {built.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section deep slant slant-left before-slant">
          <div className="wrap">
            <div className="case-row">
              <h2>The result</h2>
              <div>
                <p className="big-number">84%</p>
                <p className="lead">
                  accuracy on 184 records the model had never seen. It caught 88% of the patients
                  who did have heart disease.
                </p>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Model</th>
                      <th scope="col">Test accuracy</th>
                      <th scope="col">Cross-validation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map(([model, test, cross], i) => (
                      <tr className={i === 0 ? "chosen" : undefined} key={model}>
                        <td>{model}</td>
                        <td>{test}</td>
                        <td>{cross}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="section slant before-slant">
          <div className="wrap">
            <div className="case-row">
              <h2>What it can’t do</h2>
              <p className="muted">
                This is an academic project trained on public data. It has not been clinically
                tested and does not replace a doctor. The next steps are a larger dataset and
                clearer explanations for each prediction.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer slant="left" />
    </>
  );
}
