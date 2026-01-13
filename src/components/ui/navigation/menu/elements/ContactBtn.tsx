import { useEffect } from "react";
import { useGlobalState } from "src/contexts/GlobalStateContext";
import { MdEmail } from "react-icons/md";

export default function ContactBtn({ title }: { title: string }) {

    const { isModalOpen, isMenuOpen, toggleModal, exitMenu } = useGlobalState();

    function handleClick() {
        exitMenu();
        toggleModal();
    }

    useEffect(() => {
        if (isMenuOpen || isModalOpen) {
            document.body.classList.add("overflow-y-hidden")
        } else {
            document.body.classList.remove("overflow-y-hidden")
        }
    }, [isMenuOpen, isModalOpen]);

    return (<button className='flex items-center cursor-pointer'>
        <div aria-label={title} className={"transition ease-in-out duration-300 flex items-center justify-center gap-2 text-center text-2xl border-2 border-white rounded-full px-5 py-2 hover:bg-white hover:text-black"} onClick={handleClick} >
            <MdEmail />
            <span className="pb-1">{title}</span>
        </div>
    </button>
    );
}