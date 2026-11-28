import { useDispatch, useSelector } from "react-redux";
import { changeLanguage, changeTheme, changeSizeFont, reset } from './settingsSlice';

function Settings() {
    const settings = useSelector(state => state.settings);
    const dis = useDispatch();

    return (
        <div>
            <h2>settings</h2>

            <p>Language: {settings.language}</p>
            <button onClick={() => dis(changeLanguage())}>Change Language</button>

            <p>Theme: {settings.theme}</p>
            <button onClick={() => dis(changeTheme())}>Change Theme</button>

            <p>Font Size: {settings.fontSize}</p>
            <input
                type="range"
                min="10"
                max="30"
                value={settings.fontSize}
                onChange={(e) => dis(changeSizeFont(Number(e.target.value)))}
            />

            <div>
                <button onClick={() => dis(reset())}>Reset</button>
            </div>
        </div>
    );
}

export default Settings;