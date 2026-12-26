'use client';


import TableComponents from "@/components/table";
import { useEffect, useState } from "react";

/**
 * Hooks => usestate , useeffect
 *          usecallback , usememo
 *          usereducer , usecontext
 *          useref , useimperativehandle
 * 
 */

export default function Home() {
  const [count, setCount] = useState(0);


  useEffect(() => {
    console.log("count changed:", count);
  }, [count]);
  // Dependency array, runs when 'count' changes

  return (
    <section>
      <TableComponents rows={[
        {
          name: "أحمد",
          gmail: "test@gmail.com",
          age: 20
        },
        {
          name: "محمد",
          gmail: "test@gmail.com",
          age: 20
        },
        {
          name: "يوسف",
          gmail: "test@gmail.com",
          age: 20
        }
      ]} title="جدول الطلاب" columns={["الاسم", "البريد الإلكتروني", "العمر"]} />
      <br />
      <TableComponents rows={[
        {
          name: "معلم 1",
          gmail: "test@gmail.com",
          age: 20
        },
        {
          name: "معلم 2",
          gmail: "test@gmail.com",
          age: 20
        },
        {
          name: "معلم 3",
          gmail: "test@gmail.com",
          age: 20
        }
      ]} title="جدول المعلمين" columns={["الاسم", "المادة"]} />
      <br />
    </section >
  );
}
