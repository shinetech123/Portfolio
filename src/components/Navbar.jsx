function Navbar() {
  return (
    <nav 
  
  className="
    sticky top-0 z-500
    flex items-center justify-between
    px-20 py-0
    backdrop-blur-xl
    border-b border-cyan-500/20
    transition-all duration-500
    hover:shadow-[0_0_40px_rgba(34,211,238,0.45)]
  "
>
  

      {/* Left Side */}
      <ul className="flex gap-10 text-gray-0 font-bold  px-8 py-4">
        <li>
  <a
    href="#work"
    className="relative group transition-all duration-300 hover:text-cyan-400">
  
    Work

  </a>
</li>
        
        <li><a 
        href="#stack"
        className="relative group transition-all duration-300 hover:text-cyan-400">
          Stack

       </a></li>
        
        <li><a href="#journey"
         className="relative group transition-all duration-300 hover:text-cyan-400">Journey</a></li>
        
        <li><a href="#connect"
        className="relative group transition-all duration-300 hover:text-cyan-400">Connect</a></li>
        
      </ul>

      {/* Right Side */}
      <h1 className="text-3xl font-bold cursor-pointer">

        Shine<span className="text-cyan-400">Tech</span>
      
      </h1>

    </nav>
  );
}

export default Navbar;