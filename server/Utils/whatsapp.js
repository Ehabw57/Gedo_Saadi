const WA_NUMBER = process.env.WA_NUMBER || "201040237430";

function waLink(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

module.exports = { waLink };
