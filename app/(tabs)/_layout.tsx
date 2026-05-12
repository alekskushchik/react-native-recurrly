import { tabs } from '@/constants/data';
import { colors, components } from '@/constants/theme';
import clsx from 'clsx';
import { Tabs } from 'expo-router';
import { Image, View } from 'react-native';

const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className="tabs-icon">
      <View className={clsx('tabs-pill', { 'tabs-active': focused })}>
        <Image source={icon} resizeMode="contain" className="tabs-glyph" />
      </View>
    </View>
  );
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: Math.max(components.tabBar.horizontalInset, 0),
          backgroundColor: colors.primary,
          height: components.tabBar.height,
          marginHorizontal: components.tabBar.horizontalInset,
          borderRadius: components.tabBar.radius,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: components.tabBar.height / 2 - components.tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: components.tabBar.iconFrame,
          height: components.tabBar.iconFrame,
          alignItems: 'center',
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={tab.icon} />,
          }}
        />
      ))}
      <Tabs.Screen name="subscriptions/[id]" options={{ href: null }} />
    </Tabs>
  );
}
