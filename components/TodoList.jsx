"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from './ui/card'
import { Checkbox } from './ui/checkbox'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { useState } from "react"
import { Button } from "./ui/button"
import { CalendarIcon } from "lucide-react"
import {format} from "date-fns"
import { Calendar } from "./ui/calendar"



function TodoList() {
  const [date, setDate] = useState(new Date());

  const [open, setOpen] = useState(false);
  return (
    <div className=''> 
    <div className="text-lg font-medium mb-6">Todo List</div> 
        <Popover open={open} onOpenChange={setOpen} >
            <PopoverTrigger asChild >
              <Button className="w-full">
                <CalendarIcon/>
                {date ? format(date, "PPP") : <span>pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0 w-auto">
             <Calendar
             mode="single"
            selected={date}
            onSelect={(date)=>{
              setDate(date)
              setOpen(false);
            }}
            className="rounded-lg border"
             />
            </PopoverContent>
          </Popover>
          {/* List  */}
        <ScrollArea className='max-h-[400px] mt-4 overflow-y-auto'> 
          <div className='flex flex-col gap-4'>
         {/* LIST Item  */}
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
         <Card className='p-4'>
            <div className="flex items-center gap-4 ">
              <Checkbox id='item1'/>
              <label htmlFor="item1" className='text-muted-foreground text-sm'>You can enable or disable notifications at any time.</label>
            </div>   
          </Card>
          </div>
        </ScrollArea>    
    </div>
  )
}

export default TodoList