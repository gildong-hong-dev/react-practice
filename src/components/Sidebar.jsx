function Sidebar(props) {
    const menubar = props.menus.map(function (menu) {
        return (
            <button className={`list-group-item list-group-item-action ${props.selectedId === menu.id ? 'active' : ''}`} key={menu.id} onClick={() => props.clickMenuId(menu.id)}>{menu.name}</button>
        )
    })
    return (
        <div className="list-group mt-3">
            {menubar}
        </div>
    )
}

export default Sidebar;