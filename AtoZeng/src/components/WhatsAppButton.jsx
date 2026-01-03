function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/919922757555" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300 z-50 flex items-center gap-2"
    >
      <span className="hidden md:inline">Chat with us</span>
    </a>
  );
}

export default WhatsAppButton;