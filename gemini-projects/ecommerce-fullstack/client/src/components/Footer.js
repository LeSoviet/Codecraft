const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer>
      <div className='container'>
        <p>ProShop &copy; {currentYear}</p>
      </div>
    </footer>
  );
};
export default Footer;
