const Container = ({ children, className = "", as: Tag = "div", ...props }) => {
  return (
    <Tag
      className={`w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Container