const Social = () => {
  const socialContent = [
    { id: 1, icon: "icon-facebook", link: "https://facebook.com/greedyadventures" },
    { id: 2, icon: "icon-twitter", link: "https://twitter.com/greedyadventure" },
    { id: 3, icon: "icon-instagram", link: "https://instagram.com/greedy_adventures" },
    { id: 4, icon: "icon-linkedin", link: "https://www.linkedin.com/company/greedy-adventures" },
  ];
  return (
    <>
      {socialContent.map((item) => (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          key={item.id}
        >
          <i className={`${item.icon} text-14`} />
        </a>
      ))}
    </>
  );
};

export default Social;
