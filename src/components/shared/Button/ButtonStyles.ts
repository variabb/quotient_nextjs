
export const ButtonVariants = {
  Primary: {
    borderRadius: "10px 10px 20px 10px",
    borderColor: "#6941C7",
    backgroundColor: "#6941C7",
    "&:hover": {
      backgroundColor: "#4A16C3",
    },
    "&:focus, &:active": {
      backgroundColor: "#4A16C3",
      boxShadow: "0 0 0 4px rgba(105, 65, 199, 0.3)",
      outline: "none",
    },
  },
  OutlinePrimary: {
    borderRadius: "10px 10px 20px 10px",
    borderColor: "#6941C7",
    borderWidth: "2px",
    color: "#6941C7",
    "&:hover": {
      color: "#4A16C3",
      backgroundColor: "#F2F4F7",
      borderColor: "#4A16C3",
    },
    "&:focus, &:active": {
      color: "#4A16C3",
      backgroundColor: "#F2F4F7",
      borderColor: "#4A16C3",
      boxShadow: "0 0 0 4px rgba(105, 65, 199, 0.3)",
      outline: "none",
    },
  },
  OutlineGray: {
    borderRadius: "10px 10px 20px 10px",
    borderColor: "#98A2B3",
    borderWidth: "2px",
    color: "#101828",
    "&:hover": {
      backgroundColor: "#F2F4F7",
      borderColor: "#667085",
    },
    "&:focus, &:active": {
      backgroundColor: "#F2F4F7",
      borderColor: "#667085",
      boxShadow: "0 0 0 4px #d0d0d281",
      outline: "none",
    },
  },
  Borderless: {
    border: "none",
    color: "#6941C7",
    "&:hover": {
      backgroundColor: "#f2f4f788",
      color: "#4A16C3",
    },
    "&:focus, &:active": {
      color: "#4A16C3",
    },
  },
};
