"use client";

import useQuote from "@/hooks/useQuote";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect, ChangeEvent } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";
import NotificationModal from "../NotificationModal";
import { BsPlus } from "react-icons/bs";
import Loader from "../Loader";
import { Container, 
  MultiSelectWrapper, 
  MultiSelectButton, 
  CustomInput, 
  MultiSelectDropdown, 
  MultiSelectOption,
  SelectedOptions,
  ItemInfo,
  ItemName,
  Counter, 
  CounterButton, 
  Notification,
  QuoteButton
} from "./style"

// Define the Cleanproperties interface
interface Cleanproperties {
  id: number;
  name: string;
  amount: number;
}

const CustomClean: React.FC = () => {
  const { data: session } = useSession();
  const router = useRouter();
  
  const [customItem, setCustomItem] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<Cleanproperties[]>([]);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [quote, setQuote] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const { handleQuote, showModal, modalErrorType, modalMessage, closeModal, loading } =
    useQuote();

  const cleanproperties: Cleanproperties[] = [
    { id: 1, name: "Bedroom", amount: 0 },
    { id: 2, name: "Living Room", amount: 0 },
    { id: 3, name: "Bathroom", amount: 0 },
    { id: 4, name: "Kitchen", amount: 0 },
    { id: 5, name: "Office", amount: 0 },   
    { id: 6, name: "Hall", amount: 0 },
    { id: 7, name: "Recreation room", amount: 0 },
    { id: 12, name: "Others", amount: 0 }
    // Add more laundry items as needed
  ];

  const handleItemClick = (item: Cleanproperties) => {
    if (selectedItems.some((i) => i.id === item.id)) {
      // If the item is already in the selectedItems array, update its amount
      const updatedItems = selectedItems.map((i) =>
        i.id === item.id ? { ...i, amount: i.amount + 1 } : i
      );
      setSelectedItems(updatedItems);
    } else {
      // If the item is not in the selectedItems array, add it with amount 1
      setSelectedItems([...selectedItems, { ...item, amount: 1 }]);
    }
    setNotification(null);
  };

  const handleDecrease = (item: Cleanproperties) => {
    const updatedItems = selectedItems.map((i) => {
      if (i.id === item.id && i.amount > 0) {
        return { ...i, amount: i.amount - 1 };
      }
      return i;
    });
    setSelectedItems(updatedItems);
  };

  const handleClickOutside = (event: any) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

   // Function to add a custom item to the selected items
   const handleAddCustomItem = () => {
    if (customItem.trim() !== "") {
      setSelectedItems((prevSelectedItems) => [
        ...prevSelectedItems,
        { id: Date.now(), name: customItem, amount: 1 }, // Assign a unique id
      ]);
      setCustomItem(""); // Clear the input field after adding the item
      setNotification(null);
    }
  };

  
  const handleGetQuote = async () => {
    if (selectedItems.length <= 0) {
      setNotification("Please add item amounts before getting a quote.");
    } else {
      const quoteText = selectedItems
        .filter((item) => item.amount > 0)
        .map((item) => `${item.name} -- ${item.amount}`)
        .join(", ");
     

      setQuote(`Quote: ${quoteText}`);
      setNotification(null);
      try {
        const data = {
          type: "cleaning",
          quote: selectedItems,
        };
        handleQuote(data);
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <Container>
      <h2>Custom</h2>
      <p>Have a different cleaning need?</p>

      <MultiSelectWrapper ref={dropdownRef}>
        {/* Add an input field for custom items */}
        <MultiSelectButton onClick={() => setDropdownOpen(!isDropdownOpen)}>
          <CustomInput
            type="text"
            placeholder="Select or type ..."
            value={customItem}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setCustomItem(e.target.value)
            }
          />
          <button onClick={handleAddCustomItem}>
            <BsPlus />
          </button>
        </MultiSelectButton>
        {isDropdownOpen && (
          <MultiSelectDropdown>
            {cleanproperties.map((item) => (
              <MultiSelectOption
                key={item.id}
                onClick={() => {
                  handleItemClick(item);
                  setDropdownOpen(false);
                }}
              >
                {item.name}
              </MultiSelectOption>
            ))}
          </MultiSelectDropdown>
        )}
      </MultiSelectWrapper>

      <SelectedOptions>
        {selectedItems.map((item) => (
          <ItemInfo key={item.id}>
            <ItemName>{item.name}</ItemName>
            <Counter>
              <CounterButton onClick={() => handleDecrease(item)}>
                -
              </CounterButton>
              <span>{item.amount}</span>
              <CounterButton onClick={() => handleItemClick(item)}>
                +
              </CounterButton>
            </Counter>
          </ItemInfo>
        ))}
      </SelectedOptions>
      {notification && <Notification>{notification}</Notification>}
      <QuoteButton
        onClick={() => {
          if (session) {
            handleGetQuote();
          } else {
            router.push("/signin");
            toast("please sign in to add item to cart");
          }
        }}
       
      >
        {loading ? <Loader /> : " Get a Quote"}
       
      </QuoteButton>
      {showModal && (
        <NotificationModal
          message={modalMessage}
          errorType={modalErrorType}
          onClose={closeModal}
        />
      )}
    </Container>
  );
};

export default CustomClean;
