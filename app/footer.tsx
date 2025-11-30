const Footer = () => {
  return (
    <footer className="bg-gray-800 p-4 mt-8 w-full bottom-0 z-10 shadow-lg">
      <div className="container mx-auto text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Scientific Calculator. All rights reserved. Developed by Muhammad Sharjeel.
      </div>
    </footer>
  );
};

export default Footer;
