import { GiHamburgerMenu } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../../state/menuSlice";

const NavbarToggler = () => {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.menu.menuOpen);

  const setToggleMenu = () => {
    dispatch(toggleMenu());
  };

  return (
    <button
      type="button"
      onClick={setToggleMenu}
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      aria-controls="mobile-navigation"
      className="text-2xl p-3 border border-orange rounded-full 
                 hover:bg-orange hover:text-black transition-all duration-300"
    >
      <GiHamburgerMenu aria-hidden="true" />
    </button>
  );
};

export default NavbarToggler;
