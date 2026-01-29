function Input({inputType, id, placeholder, ...rest}) {
    return (
        <div className="border border-gray-300 h-8 w-100 rounded-lg">
            <input type={inputType} id={id} placeholder={placeholder} {...rest} className="outline-none w-full h-full px-3"/>
        </div>
    )
}

export default Input