import { useSelector } from "react-redux";

function Button({ englishText, hebrewText, onClick }) {
    const { language, theme, fontSize } = useSelector(state => state.settings);

    return (
        <button
            onClick={onClick}
            style={{
                backgroundColor: theme === 'dark' ? '#222' : '#fff',
                color: theme === 'dark' ? '#fff' : '#222',
                fontSize: fontSize
            }}
        >
            {language === 'en' ? englishText : hebrewText}
        </button>
    );
}

export default Button;