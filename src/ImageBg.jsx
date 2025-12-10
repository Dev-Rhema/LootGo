function ImageBg({ img, children, className }) {
  return (
    <div
      className={`w-full h-full bg-cover bg-no-repeat bg-center px-30 ${className} relative max-lg:px-10 max-md:px-4`}
      style={{ backgroundImage: `url(${img})` }}
    >
      {children}
    </div>
  );
}

export default ImageBg;
