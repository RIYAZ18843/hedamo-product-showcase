function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-8">
      <div className="container mx-auto text-center">
        <p>&copy; 2025 Hedamo. All rights reserved.</p>
        <p className="mt-2">
          <a href="#" className="hover:underline">Privacy Policy</a> |{" "}
          <a href="#" className="hover:underline">Terms of Service</a>
        </p>
        <p className="mt-4 text-sm text-gray-400">
          Developed by <span className="font-semibold text-white">MD Riyaz</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
