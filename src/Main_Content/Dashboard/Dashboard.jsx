import { motion } from 'framer-motion';

import React from 'react';
import Cards from './cards';
import RecentTransactions from './RecentTransactions';
import SpendingChart from './SpendingChart';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-[30px]">
      {/* Cards Section Animation */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <Cards />
      </motion.div>

      {/* Grid Section Animation */}
      <motion.div
        className="grid grid-cols-2 gap-[40px] max-md:grid-cols-1"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      >
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SpendingChart />
        </motion.div>

        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        >
          <RecentTransactions />
        </motion.div>
      </motion.div>
    </div>
  );
}
