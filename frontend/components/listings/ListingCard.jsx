import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getConditionLabel, formatCurrency } from '@/lib/utils';
import Badge from '../ui/Badge';

export default function ListingCard({ listing }) {
  const imageUrl = listing.images?.[0]?.url || '/no-image.svg';
  
  return (
    <Link href={`/listings/${listing._id}`} className="group block h-full">
      <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-200 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-600 h-full flex flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-gray-700">
          <Image 
            src={imageUrl} 
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
          />
          {listing.status === 'SOLD' && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
              <span className="text-white text-2xl font-bold uppercase tracking-widest border-2 border-white px-4 py-2 rounded shadow-lg transform -rotate-12">Sold Out</span>
            </div>
          )}
          {listing.status === 'PAUSED' && (
            <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center z-10">
              <span className="text-white text-xl font-bold uppercase tracking-widest border-2 border-white px-4 py-2 rounded shadow-lg">Paused</span>
            </div>
          )}
          {listing.status !== 'SOLD' && listing.status !== 'PAUSED' && (
            <div className="absolute top-2 right-2 flex gap-1 z-20">
              {['RENT', 'RENT_AND_SALE'].includes(listing.transactionType) ? (
                <Badge status="rented" label="For Rent" className="shadow-sm" />
              ) : null}
              {['SALE', 'RENT_AND_SALE'].includes(listing.transactionType) ? (
                <Badge status="sold" label="For Sale" className="shadow-sm bg-purple-100 text-purple-800" />
              ) : null}
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 transition-colors">
              {listing.title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 mb-3 mt-auto">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{listing.category}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{getConditionLabel(listing.condition)}</span>
          </div>

          <div className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-3 flex flex-col gap-1">
            {['RENT', 'RENT_AND_SALE'].includes(listing.transactionType) && (
              <div className="flex justify-between items-end">
                <span className="text-sm text-gray-500 dark:text-gray-400">Rent</span>
                <span className="font-bold text-indigo-600">
                  {formatCurrency(listing.rentalPrice?.amount)} <span className="text-xs text-gray-500 dark:text-gray-400 font-normal">/{listing.rentalPrice?.unit}</span>
                </span>
              </div>
            )}
            {['SALE', 'RENT_AND_SALE'].includes(listing.transactionType) && (
              <div className="flex justify-between items-end mt-1">
                <span className="text-sm text-gray-500 dark:text-gray-400">Buy</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {formatCurrency(listing.salePrice)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
