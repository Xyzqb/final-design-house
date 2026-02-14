import { useState } from "react";
import { Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BookingDrawer from "@/components/layout/BookingDrawer";

const BookingFloat = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* SHOW BUTTON ONLY WHEN DRAWER IS CLOSED */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block fixed left-0 top-[45%] -translate-y-1/2 z-[999]"
          >
            <motion.button
              onClick={() => setOpen(true)}
              whileHover={{ x: 3 }}
              className="group relative"
              aria-label="Book a Meeting"
            >
              <div className="bg-[#DE802B] text-white px-2 py-4 rounded-r-md shadow-md hover:bg-[#000066] transition-colors">
                <div className="flex flex-col items-center gap-1">
                  <Calendar className="w-4 h-4" strokeWidth={2.5} />
                  <div
                    className="text-[12px] font-bold tracking-[0.12em] uppercase"
                    style={{
                      writingMode: "vertical-rl",
                      textOrientation: "mixed",
                    }}
                  >
                    Book Meeting
                  </div>
                </div>
              </div>

              {/* Tooltip */}
              <div className="absolute left-full ml-2.5 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 text-white px-2 py-1 rounded text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Schedule a Meeting
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-gray-900 rotate-45" />
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DRAWER */}
      <BookingDrawer open={open} onOpenChange={setOpen} />
    </>
  );
};

export default BookingFloat;
