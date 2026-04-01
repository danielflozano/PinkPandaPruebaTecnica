interface Props {
  children?: React.ReactNode
}
const AuthLayout = ({ children }: Props) => {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center p-4">
      {children}
    </div>
  )
}

export default AuthLayout
