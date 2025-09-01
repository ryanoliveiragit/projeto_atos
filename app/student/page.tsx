import StudentUser from "@/app/components/shared/student-user";
import { Sidebar } from "../components/shared/sidebar/sidebar";

export default function Page() {
  return (
    <div>
      <h1>Student Page</h1>
      <Sidebar />
      <StudentUser name="John Doe" email="john.doe@example.com" />
    </div>
  );
}
