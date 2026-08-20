"use client";

import Keyboard from "react-simple-keyboard";
import "react-simple-keyboard/build/css/index.css";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

type Props = {
	value: string;
	onChange: (value: string) => void;
	onEnter?: () => void;
};

export const Keyboard_comp = ({ value = "", onChange, onEnter }: Props) => {
	const keyboardRef = useRef<any>(null);
	useEffect(() => {
		keyboardRef.current?.setInput(value);
	}, [value]);
	const { resolvedTheme } = useTheme();

	const layout = {
		default: [
			"\u0451 1 2 3 4 5 6 7 8 9 0 - = {bksp}",
			"{tab} \u0439 \u0446 \u0443 \u043a \u0435 \u043d \u0433 \u0448 \u0449 \u0437 \u0445 \u044a \\",
			"{lock} \u0444 \u044b \u0432 \u0430 \u043f \u0440 \u043e \u043b \u0434 \u0436 \u044d {enter}",
			"{shift} / \u044f \u0447 \u0441 \u043c \u0438 \u0442 \u044c \u0431 \u044e . {shift}",
			".com @ {space}",
		],
		shift: [
			'\u0401 ! " \u2116 ; % : ? * ( ) _ + {bksp}',
			"{tab} \u0419 \u0426 \u0423 \u041a \u0415 \u041d \u0413 \u0428 \u0429 \u0417 \u0425 \u042a /",
			"{lock} \u0424 \u042b \u0412 \u0410 \u041f \u0420 \u041e \u041b \u0414 \u0416 \u042d {enter}",
			"{shift} | \u042f \u0427 \u0421 \u041c \u0418 \u0422 \u042c \u0411 \u042e , {shift}",
			".com @ {space}",
		],
	};

	const display = {
		"{tab}": "Tab",
		"{lock}": "Caps",
		"{bksp}": "⌫",
		"{enter}": "Ввод",
		"{shift}": "⇧",
		"{space}": "Пробел",
	};

	const handleKeyboardChange = (nextValue: string) => {
		onChange(nextValue);
	};

	const [layoutName, setLayoutName] = useState<"default" | "shift">("default");

	const onKeyPress = (button: string) => {
		if (button === "{shift}") {
			setLayoutName((prev) => (prev === "default" ? "shift" : "default"));
		}
		if (button === "{enter}") {
			onEnter?.();
		}
	};

	return (
		<Keyboard
			keyboardRef={(instance) => {
				keyboardRef.current = instance;
			}}
			theme={`hg-theme-default kiosk-keyboard ${resolvedTheme === "dark" ? "kiosk-keyboard--dark" : "kiosk-keyboard--light"}`}
			onChange={handleKeyboardChange}
			onKeyPress={onKeyPress}
			layout={layout}
			display={display}
			layoutName={layoutName}
			inputName="group"
		/>
	);
};
