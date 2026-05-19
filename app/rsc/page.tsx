import ClientComponent from "@/components/ClinetComponent"
import Link from "next/link"

export default function ServerComponent() {
    console.log('Server')
    return (
    <div>
        サーバー
        <ClientComponent />
        <Link href="/about">About</Link>
    </div>
  )
}
