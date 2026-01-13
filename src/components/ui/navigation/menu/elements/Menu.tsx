import MenuItem from './MenuItem';
import ContactBtn from './ContactBtn';

export default function Menu() {
    return (<>
        <MenuItem title={"About"} index={0} />
        <MenuItem title={"Work"} index={1} />
        <MenuItem title={"Services"} index={2} />
        <ContactBtn title={"Contact Us"} index={3} />
    </>);
}