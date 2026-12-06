import { Link, NavLink } from "react-router-dom";
import useAuth from "../../zustand/auth";
import Spinner from "../Re-UsableCom/Spinner";
import { Button, Menu, MenuItem } from "@mui/material";
import React from "react";
import useWishlist from "../../zustand/wishlist";
import useCart from "../../zustand/cart";

export default function AuthProsses() {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const user = useAuth((s) => s.currentUser);
  const isPendingUser = useAuth((s) => s.isPendingUser);
  const isPendingLogout = useAuth((s) => s.isPendingLogout);
  const logout = useAuth((s) => s.logout);
  const clearWishlist = useWishlist(s => s.clearWishlist)

  const handelLogout = async () => {
    await logout();
    handleClose();
    clearWishlist() ; 
  };

  if (isPendingUser || isPendingLogout) {
    return <Spinner />;
  }

  return (
    <div className="flex gap-2">
      {user ? (
        <div>
          <Button
            id={buttonId}
            aria-controls={open ? menuId : undefined}
            aria-haspopup="true"
            aria-expanded={open}
            onClick={handleClick}
            color={"inherit"}
          >
            welcome | {user.name}
          </Button>
          <Menu
            className="w-full"
            id={menuId}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            slotProps={{
              list: {
                "aria-labelledby": buttonId,
              },
            }}
          >
            <MenuItem sx={{ width: "200px" }} onClick={handleClose}>
              Profile
            </MenuItem>
            <MenuItem sx={{ width: "200px" }} onClick={handelLogout}>
              <button
                disabled={isPendingLogout}
                className=" text-left disabled:cursor-not-allowed cursor-pointer bg-red-600 rounded-lg  p-2 text-white w-full "
              >
                Logout
              </button>
            </MenuItem>
          </Menu>
        </div>
      ) : (
        <div className="flex gap-2">
          <NavLink className="font-medium text-lg" to={"sign-up"}>
            Register
          </NavLink>
          <span className="h-7 w-0.75 bg-(--main-color) rounded-lg"></span>
          <NavLink className="font-medium text-lg" to={"sign-in"}>
            Login
          </NavLink>
        </div>
      )}
    </div>
  );
}
