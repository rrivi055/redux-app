import Settings from './features/settings/Settings';
import Button from './common/components/Button';
import Image from './common/components/Image';
import heroImg from './assets/hero.png';

function App() {
    return (
        <>
            <Settings />

            <hr />

            <Button
                englishText="Click me"
                hebrewText="לחץ עליי"
                onClick={() => alert('Clicked')}
            />

            <Image
                src={heroImg}
                englishAlt="Example image"
                hebrewAlt="תמונה לדוגמה"
            />

        </>
    );
}

export default App;