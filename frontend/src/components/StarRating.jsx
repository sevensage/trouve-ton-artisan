function StarRating({ note }) {

  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(note)) {
      stars.push("⭐");
    } else {
      stars.push("☆");
    }
  }

  return <span>{stars.join(" ")}</span>;
}

export default StarRating;

