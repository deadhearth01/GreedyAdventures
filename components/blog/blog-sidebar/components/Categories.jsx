import Link from "next/link";

const Categories = () => {
  const catContent = [
    { id: 1, name: "Solo Skydiving", number: "5" },
    { id: 2, name: "Tandem Skydiving", number: "2" },
    { id: 3, name: "AFF Course", number: "2" },
    { id: 4, name: "Costs & Gear", number: "2" },
    { id: 5, name: "Dropzone Guides", number: "2" },
  ];
  return (
    <>
      {catContent.map((item) => (
        <Link
          href="/blog-list-v1"
          className="d-flex items-center justify-between text-dark-1"
          key={item.id}
        >
          <span className="text-15 text-dark-1">{item.name}</span>
          <span className="text-14 text-light-1">{item.number}</span>
        </Link>
      ))}
    </>
  );
};

export default Categories;
