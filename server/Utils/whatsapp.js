const WA_NUMBER = process.env.WA_NUMBER || "201120250073";

function waLink(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

module.exports = { waLink };
