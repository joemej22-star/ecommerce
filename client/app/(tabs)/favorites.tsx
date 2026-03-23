import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { useWishlist } from '@/context/WishlistcContext'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import ProductCard from '@/components/ProductCard'
import Header from '@/components/Header'

export default function Favorites() {

  const {wishlist} = useWishlist()
  const router = useRouter(

  )
  return (
    <SafeAreaView className='flex-1 bg-surface' edges={['top']}>
      <Header title='Wishlist' showMenu showCart/>

      {wishlist.length > 0} ? (
        <ScrollView className='flex-1 px-4 mt-4' showsVerticalScrollIndicator={false}>
          <View className='flex-row flex-wrap justify-between'>
          {wishlist.map((product)=>(
            <ProductCard key={product._id} product={product}/>
          ))}
          </View>
        </ScrollView>
      ) : (
          <View className='flex-1 items-center justify-center'>
          <Text className='text-secondary text-lg'>Your wishlist is empty</Text>
          <TouchableOpacity onPress={()=> router.push('/')} className='mt-4'>
            <Text className='text-primary font-bold'>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      )
    </SafeAreaView>
  )
}