const MenuButton = () => {
  return (
    <label
      htmlFor="menu-toggle"
      className="cursor-pointer w-8 h-8 border border-slate-700 rounded-lg flex flex-col justify-center items-center p-2 lg:hidden"
    >
      <span className="border rounded-xs w-full my-0.5"></span>
      <span className="border rounded-xs w-full my-0.5"></span>
      <span className="border rounded-xs w-full my-0.5"></span>
    </label>
  );
};

export default MenuButton;
