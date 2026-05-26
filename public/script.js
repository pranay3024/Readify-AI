async function uploadImage() {

  const fileInput =
    document.getElementById(
      "imageInput"
    );

  if (!fileInput.files[0]) {

    alert(
      "Please upload an image"
    );

    return;
  }

  const loader =
    document.getElementById(
      "loader"
    );

  const resultDiv =
    document.getElementById(
      "result"
    );

  const file =
    fileInput.files[0];

  // IMAGE PREVIEW
  const imageURL =
    URL.createObjectURL(file);

  resultDiv.innerHTML = `

    <div class="result-card">

      <h3>
        Uploaded Image
      </h3>

      <img
        src="${imageURL}"
        class="preview-image"
      />

    </div>

  `;

  loader.style.display =
    "flex";

  const formData =
    new FormData();

  formData.append(
    "image",
    file
  );

  try {

    const response =
      await fetch(
        "/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

    const data =
      await response.json();

    loader.style.display =
      "none";

    let sentimentClass =
      "sentiment-neutral";

    let sentimentText =
      "Neutral";

    if (
      data.sentimentScore > 0
    ) {

      sentimentClass =
        "sentiment-positive";

      sentimentText =
        "Positive";
    }

    else if (
      data.sentimentScore < 0
    ) {

      sentimentClass =
        "sentiment-negative";

      sentimentText =
        "Negative";
    }

    resultDiv.innerHTML += `

      <div class="result-card">

        <h3>
          Extracted Text
        </h3>

        <p>
          ${data.extractedText}
        </p>

      </div>

      <div class="result-card">

        <h3>
          Extracted Numbers
        </h3>

        <p>
          ${data.numbers || "No numbers found"}
        </p>

      </div>

      <div class="result-card">

        <h3>
          Sentiment Analysis
        </h3>

        <p class="${sentimentClass}">
          ${sentimentText}
        </p>

      </div>

    `;

  } catch (error) {

    loader.style.display =
      "none";

    console.log(error);

    alert(
      "Error occurred"
    );
  }
}