import { useRef, useState } from "react";
import "./HamburgerMenu.css";

function HamburgerMenu({ items, setItems }) {
    const inputRef = useRef(null);

    const addItem = () => {
        const value = inputRef.current.value;
        if (value.trim() !== "") {
            setItems(prevItems => [...prevItems, value]);
            inputRef.current.value = ""; // ← null ではなく空文字
        }
    }

    const removeItem = (targetIndex) => {
        setItems(prevItems => prevItems.filter((_, index) => index !== targetIndex));
    }

    return (
        <>
            <div id="HumMenu">

                {
                    items.map((item, index) => (
                        <div className="item">
                            <p>{item}</p>
                            <button onClick={() => removeItem(index)}>削除</button>
                        </div>
                    ))
                }
                <div id="addArea">
                    <input
                        type="text"
                        ref={inputRef}
                    ></input>
                    <button onClick={addItem}>項目追加</button>
                </div>

            </div>

        </>
    );
}

export default HamburgerMenu;