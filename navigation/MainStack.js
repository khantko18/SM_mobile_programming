import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import TabNavigator from "./TabNavigator";
import DrawerContent from "../components/DrawerContent";

const Drawer = createDrawerNavigator();

const MainStack = (props) => {
  return (
    <Drawer.Navigator
      drawerContent={(drawerProps) => (
        <DrawerContent
          {...drawerProps}
          transactions={props.transactions}
          getSummary={props.getSummary}
          clearAllTransactions={props.clearAllTransactions}
        />
      )}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerStyle: {
          width: 320,
        },
        swipeEnabled: true,
        swipeEdgeWidth: 50,
      }}
    >
      <Drawer.Screen name="Tabs" options={{ unmountOnBlur: false }}>
        {(screenProps) => <TabNavigator {...screenProps} {...props} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
};

export default MainStack;
