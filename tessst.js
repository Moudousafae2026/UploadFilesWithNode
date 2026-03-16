const fetchImage = new Promise((resolve, reject) => {
  reject("Error fetching image");
  // fetch image code
  setTimeout(() => {
    const image = "image_url";
    resolve(image);
  }, 3000);
});

function example() {
  fetchImage
    .then((image) => {
      console.log(image);
    })
    .catch((error) => {
      console.error(error);
    });
}

example();
