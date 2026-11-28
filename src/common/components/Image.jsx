import { useSelector } from "react-redux";

function Image({ src, englishAlt, hebrewAlt }) {
    const { language, theme } = useSelector(state => state.settings);

    return (
        <img
            src={src}
            alt={language === 'en' ? englishAlt : hebrewAlt}
            style={{
                width: 200,
                border: `5px solid ${theme === 'dark' ? '#222' : '#ccc'}`
            }}
        />
    );
}

export default Image;