import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import {Outfit} from '../types/outfit';

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

interface TryOnSheetProps {
  visible: boolean;
  outfit: Outfit | null;
  onClose: () => void;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const TryOnSheet: React.FC<TryOnSheetProps> = ({visible, outfit, onClose}) => {
  const [selectedSize, setSelectedSize] = useState('M');

  if (!outfit) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        
        <View style={styles.sheet}>
          {/* Handle */}
          <View style={styles.handle} />

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Try On</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Outfit Image */}
            <View style={styles.imageContainer}>
              <Image
                source={{uri: outfit.imageUrl}}
                style={styles.image}
                resizeMode="cover"
              />
            </View>

            {/* Outfit Details */}
            <View style={styles.detailsSection}>
              <Text style={styles.outfitTitle}>{outfit.title}</Text>
              <Text style={styles.price}>₩{outfit.price.toLocaleString()}</Text>
              
              {outfit.description && (
                <Text style={styles.description}>{outfit.description}</Text>
              )}
            </View>

            {/* Items List */}
            <View style={styles.itemsSection}>
              <Text style={styles.sectionTitle}>Included Items</Text>
              {outfit.items.map((item, index) => (
                <View key={index} style={styles.itemRow}>
                  <View style={styles.colorDot} style={{backgroundColor: item.colorHex}} />
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>₩{item.priceKRW.toLocaleString()}</Text>
                </View>
              ))}
            </View>

            {/* Size Picker */}
            <View style={styles.sizeSection}>
              <Text style={styles.sectionTitle}>Select Size</Text>
              <View style={styles.sizePicker}>
                {SIZES.map(size => (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.sizeButton,
                      selectedSize === size && styles.sizeButtonActive,
                    ]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text
                      style={[
                        styles.sizeButtonText,
                        selectedSize === size && styles.sizeButtonTextActive,
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* AR Try-On Button (Coming Soon) */}
            <TouchableOpacity style={styles.arButton} disabled>
              <Text style={styles.arButtonText}>🔮 Open AR Try-On</Text>
              <Text style={styles.comingSoonText}>(Coming Soon)</Text>
            </TouchableOpacity>

            {/* Add to Cart Button */}
            <TouchableOpacity style={styles.addToCartButton}>
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>

            <View style={styles.bottomSpacing} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: SCREEN_HEIGHT * 0.9,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1c1410',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: '#666',
  },
  imageContainer: {
    width: '100%',
    height: 280,
    backgroundColor: '#f5f5f5',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  outfitTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1c1410',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ff8c42',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  itemsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1410',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  sizeSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sizePicker: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sizeButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#ff8c42',
  },
  sizeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  sizeButtonTextActive: {
    color: '#ff8c42',
  },
  arButton: {
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    marginBottom: 12,
  },
  arButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#999',
  },
  comingSoonText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  addToCartButton: {
    marginHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 16,
    backgroundColor: '#ff8c42',
    alignItems: 'center',
    shadowColor: '#ff8c42',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  addToCartText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  bottomSpacing: {
    height: 40,
  },
});

