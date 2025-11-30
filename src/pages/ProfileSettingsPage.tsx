import { CheckIcon, ChevronRight, Edit, EyeIcon, EyeOffIcon, Loader2, XIcon } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { useNavigate } from "react-router-dom";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";
import { useEffect, useRef, useState } from "react";
import ConfirmationModal from "../components/ui/ConfirmationModal";

const CustomInput = ({
  label,
  onSave,
  value,
  loading,
  readOnly,
  placeholder,
  type,
}: {
  label: string;
  onSave: (value: string) => void;
  value: string;
  loading?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  type?: "text" | "password";
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputType, setInputType] = useState<"text" | "password">("text");

  useEffect(() => {
    setInputValue(value);
    setIsEditing(false);
    if (inputRef.current) {
      inputRef.current.blur();
    }
  }, [value]);

  return (
    <div className="flex flex-col gap-2 lg:gap-[0.5vw]">
      <label className="font-size-20px font-poppins-regular text-white">
        {label}
      </label>
      <div className="flex items-center gap-2 lg:gap-[0.5vw] bg-[#2F2F2F] px-2 lg:px-[0.8vw] rounded-full">
        <input
          ref={inputRef}
          type={inputType || "text"}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full bg-transparent py-1 lg:py-[0.5vw] font-size-20px font-poppins-regular text-white outline-none flex-1 disabled:cursor-not-allowed disabled:opacity-50"
          readOnly={!isEditing || readOnly}
          placeholder={placeholder || "Enter here..."}
        />
        {!readOnly && (
          <div className="flex items-center gap-2 lg:gap-[0.5vw]">
            {type === "password" && isEditing && (
              <button
                onClick={() => {
                  setInputType(inputType === "password" ? "text" : "password");
                }}
                className="cursor-pointer"
              >
                {inputType === "password" ? (
                  <EyeIcon className="size-5 lg:size-[1.5vw] text-[#3c709a] " />
                ) : (
                  <EyeOffIcon className="size-5 lg:size-[1.5vw] text-[#3c709a] " />
                )}
              </button>
            )}
            <button
              onClick={() => {
                if (isEditing) {
                  setIsEditing(!isEditing);
                  setInputValue(value);
                } else {
                  if (inputRef.current) {
                    inputRef.current.focus();
                  }
                  setIsEditing(!isEditing);
                }
              }}
              className="cursor-pointer"
            >
              {isEditing ? (
                <XIcon className="size-5 lg:size-[1.5vw] text-[#db5a87] " />
              ) : (
                <Edit className="size-5 lg:size-[1.5vw] text-[#4a329f] " />
              )}
            </button>
            {isEditing && (
              <button
                onClick={() => {
                  onSave(inputValue);
                  setIsEditing(!isEditing);
                }}
                className="cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="size-5 lg:size-[1.5vw] text-[#db5a87] animate-spin" />
                ) : (
                  <CheckIcon className="size-5 lg:size-[1.5vw] text-[#3c9a72] " />
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const PrintTab = ({
  title,
  description,
  onClick,
  icon,
  color,
  collapsedComponent,
}: {
  title: string;
  description: string;
  onClick?: () => void;
  icon: string;
  color?: string;
  collapsedComponent?: React.ReactNode;
}) => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="flex flex-col max-w-[700px] lg:max-w-[50vw] xl:max-w-[40vw] justify-between p-4 lg:p-[1vw] bg-[#671FC726] hover:bg-[#671FC726]/20 transition-colors gap-4 rounded-md lg:rounded-[1vw]">
      <button
        onClick={onClick ? onClick : () => setToggle(!toggle)}
        className="w-full flex items-center gap-4 lg:gap-[1vw]"
      >
        <div className="flex items-center flex-1 gap-4 lg:gap-[1vw]">
          <img
            src={icon}
            alt={title}
            className="w-5 h-5 lg:w-[2vw] lg:h-[2vw] object-contain"
          />
          <div className="flex flex-col">
            <h3
              className={`font-size-20px text-left font-poppins-regular`}
              style={{ color: color ? color : "white" }}
            >
              {title}
            </h3>
            <p className="font-size-18px font-poppins-regular text-[#939393]">
              {description}
            </p>
          </div>
        </div>
        <ChevronRight
          className={`transition-transform duration-300 ${
            toggle ? "rotate-90" : ""
          } text-gray-400 size-5 lg:size-[1.5vw]`}
        />
      </button>
      {toggle && (
        <div className="w-full border-t border-[#671FC7] pt-4 lg:pt-[1vw]">
          {collapsedComponent}
        </div>
      )}
    </div>
  );
};

const ProfileSettingsComponent = () => {
  return (
    <div className="flex flex-col gap-2 lg:gap-[1.5vw]">
      <CustomInput
        label="Full Name"
        value="John Doe"
        onSave={() => {}}
        placeholder="Enter full name..."
      />
      <CustomInput
        label="Email"
        value="john.doe@example.com"
        onSave={() => {}}
        placeholder="Enter email..."
      />
    </div>
  );
};

const PasswordSecurityComponent = () => {
  return (
    <div className="flex flex-col gap-2 lg:gap-[1.5vw]">
      <CustomInput
        label="Old Password"
        value="********"
        onSave={() => {}}
        readOnly
      />
      <CustomInput
        label="New Password"
        value=""
        onSave={() => {}}
        placeholder="Enter new password..."
        type="password"
      />
    </div>
  );
};

const ProfileSettingsPage = () => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const openLogoutModal = () => {
    setShowLogoutModal(true);
  };

  const accountTabs = [
    {
      title: "Profile Information",
      description: "Update your personal details",
      icon: ImagesPath.userCircleIcon,
      collapsedComponent: <ProfileSettingsComponent />,
    },
    {
      title: "Password & Security",
      description: "Manage your security preferences",
      icon: ImagesPath.passwordIcon,
      collapsedComponent: <PasswordSecurityComponent />,
    },
    {
      title: "Log Out",
      description: "Sign out of your account",
      onClick: openLogoutModal,
      icon: ImagesPath.logoutIcon,
      color: "#f6616a",
    },
  ];

  return (
    <AppLayout>
      <ContentHeader
        title="Settings"
        description="Manage your Account Settings and Preferences"
        backButton
      />

      <div className="flex flex-col gap-6 lg:gap-[1.5vw]">
        <div>
          <h2 className="font-size-24px font-poppins-regular text-[#4A329F] mb-3 lg:mb-[0.8vw]">
            Account
          </h2>

          <div className="flex flex-col gap-2 lg:gap-[1.5vw]">
            {accountTabs.map((tab) => (
              <PrintTab key={tab.title} {...tab} />
            ))}
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Confirm Logout"
        message="Are you sure you want to log out? You will need to sign in again to access your account."
        confirmText="Log Out"
        cancelText="Cancel"
        confirmColor="#f6616a"
      />
    </AppLayout>
  );
};

export default ProfileSettingsPage;
