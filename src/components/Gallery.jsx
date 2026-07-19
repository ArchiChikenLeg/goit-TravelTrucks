export default function Gallery({ images }) {
  return (
    <section className="gallery">
      <div className="gallery-main">
        <img src={images?.[0]?.original} alt="Camper" />
      </div>
      <div className="gallery-thumbs">
        {images?.map((item, index) => (
          <img key={index} src={item.thumb} alt={`Gallery ${index + 1}`} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
