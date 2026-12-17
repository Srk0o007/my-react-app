import './TabButton.css';

export default function TabButton({children, isActiveTab, ...props}) {
    return (
       <li>
        <button className={isActiveTab ? 'active' : ''} {...props}>
            {children}
        </button>
       </li>
    );
}