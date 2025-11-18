function Footer() {
  return (
    <footer className="bg-[#0a5c4a] text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Azima Properties Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
