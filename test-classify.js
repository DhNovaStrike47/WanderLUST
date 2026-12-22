const tf = require("@tensorflow/tfjs");
const mobilenet = require("@tensorflow-models/mobilenet");
const sharp = require("sharp");

async function classifyLocalImage(imagePath) {
    // STEP A: decode the image file into raw pixels
    // MobileNet expects a 224x224 image with 3 color channels (R,G,B)
    const { data, info } = await sharp(imagePath)
        .resize(224, 224)
        .removeAlpha()          // MobileNet doesn't want a 4th (transparency) channel
        .raw()
        .toBuffer({ resolveWithObject: true });

    // STEP B: turn that raw pixel buffer into a "tensor"
    // A tensor is just TensorFlow's name for a multi-dimensional array of numbers.
    // Shape [224, 224, 3] = 224 rows x 224 cols x 3 color channels
    const imageTensor = tf.tensor3d(data, [info.height, info.width, info.channels]);

    // STEP C: load MobileNet (downloads the pretrained model once, then caches it)
    const model = await mobilenet.load({
    version: 1,
    alpha: 1.0,
    modelUrl: "https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_1.0_224/model.json"
});

    // STEP D: run inference — ask the model "what do you see?"
    const predictions = await model.classify(imageTensor);

    console.log(predictions);
    imageTensor.dispose(); // free up memory — tensors don't auto garbage-collect
}

console.log("Starting...");
classifyLocalImage("./beach.jpg")
  .then(() => console.log("Done"))
  .catch(err => console.error("FAILED AT:", err)); // put any test image in the same folder