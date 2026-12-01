
"use client";

import { useEffect, useState } from "react";

export default function AgeNotice() {
  const [checked, setChecked] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const ageVerified = document.cookie
      .split("; ")
      .some((item) => item === "age_verified=1");

    setVerified(ageVerified);
    setChecked(true);
  }, []);

  function confirmAdult() {
    document.cookie =
      "age_verified=1; Path=/; Max-Age=2592000; SameSite=Lax; Secure";

    setVerified(true);
  }

  if (!checked || verified) {
    return null;
  }

  return (
    <div
      className="noticeBackdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-title"
    >
      <div className="noticeCard">
        <div className="noticeMark">18+</div>

        <p className="eyebrow">
          AGE-RESTRICTED WEBSITE
        </p>

        <h2 id="notice-title">
          Are you 18 or older?
        </h2>

        <p>
          You must be at least 18 years old to enter.
          By continuing, you confirm that you are an
          adult and accessing this site is legal
          where you live.
        </p>

        <button
          className="primaryButton"
          onClick={confirmAdult}
        >
          I am 18 or older — Enter
        </button>

        <a
          className="ageLeave"
          href="https://www.google.com/"
        >
          I am under 18 — Leave
        </a>

        <p className="finePrint">
          Age confirmation is not formal age verification.
        </p>
      </div>
    </div>
  );
}
