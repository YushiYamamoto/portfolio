import MenuItem from './MenuItem';
import ContactBtn from './ContactBtn';

export default function Menu() {
    return (<>
        <MenuItem title={"About"} />
        <MenuItem title={"Work"} />
        <MenuItem title={"Services"} />
        <ContactBtn title={"Contact Us"} />
    </>);
}