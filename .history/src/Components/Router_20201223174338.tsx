import React from 'react';
import { Route, Switch } from 'react-router-dom';
import Home from './../Pages/Home';
import Routes from './../Shared/routes';
import AddAdmin from '../Pages/AddAdmin';
import EditAdmin from '../Pages/EditAdmin';
import AdminList from '../Pages/AdminList';
import BrandList from '../Pages/BrandList';
import AddNewsSource from '../Pages/AddNewsSource';
import EditNewsSource from '../Pages/EditNewsSource';
import NewsSourceList from '../Pages/NewsSourceList';
import EditStoreObject from '../Pages/EditStoreObject';
import StoreObjectList from '../Pages/StoreObjectList';
import NewsCategoryList from '../Pages/NewsCategoryList';
import RequestList from '../Pages/RequestList';
import EditRestaurantType from '../Pages/EditRestaurantType';
import AddRestaurantType from '../Pages/AddRestaurantType';
import RestaurantTypeList from '../Pages/RestaurantTypeList';
import AddNews from '../Pages/AddNews';
import EditNews from '../Pages/EditNews';
import NewsList from '../Pages/NewsList';
import ClientList from '../Pages/ClientList';
import Privacy from '../Pages/Privacy';
import ClientItem from '../Pages/ClientItem';
import NewsListByCarsStoreObject from '../Pages/NewsListByCarsStoreObject';
import NotificationList from '../Pages/NotificationList';
import RequestListByClient from '../Pages/RequestListByClient';
import StaticRoadHelp from '../Pages/StaticRoadHelp';
import StaticTuning from '../Pages/StaticTuning';
import LogList from '../Pages/LogList';
import EditDishType from '../Pages/EditDishType';
import AddDishType from '../Pages/AddDishType';
import DishTypeList from '../Pages/DishTypeList';

export default () => {
    return (
        <Switch>
            <Route path={`${Routes.APP_ERROR_LOG}:clientId`} component={LogList} />
            <Route path={`${Routes.APP_ERROR_LOG}`} component={LogList} />
            <Route path={Routes.ADMIN_CREATE} component={AddAdmin} />
            <Route path={Routes.PRIVACY} component={Privacy} />
            <Route path={Routes.EDIT_STATIC_ROAD_HELP} component={StaticRoadHelp} />
            <Route path={Routes.EDIT_STATIC_TUNNING} component={StaticTuning} />
            <Route path={Routes.NEWS_CREATE} component={AddNews} />
            <Route path={`${Routes.NEWS_EDIT}:newsId`} component={EditNews} />
            <Route path={Routes.DISH_TYPE_CREATE} component={AddDishType} />
            <Route path={Routes.DISH_TYPE_EDIT()} component={EditDishType} />
            <Route path={Routes.DISH_TYPE_LIST} component={DishTypeList} />
            <Route path={`${Routes.NEWS_EDIT}:newsId`} component={EditNews} />
            <Route path={`${Routes.ADMIN_EDIT}:adminId`} component={EditAdmin} />
            <Route path={Routes.BRAND_LIST} component={BrandList} />
            <Route path={Routes.NEWS_LIST} component={NewsList} />
            <Route path={`${Routes.NEWS_LIST_BY_STORE_OBJECT}:storeObjectId`} component={NewsListByCarsStoreObject} />
            <Route path={Routes.CLIENT_LIST} component={ClientList} />
            <Route path={`${Routes.CLIENT_ITEM}:clientId`} component={ClientItem} />
            <Route path={Routes.ADMIN_LIST} component={AdminList} />
            <Route path={`${Routes.NOTIFICATION_LIST}:clientId`} component={NotificationList} />
            {/* <Route path={Routes.STORE_OBJECT_CREATE} component={AddStoreObject} /> */}
            <Route path={`${Routes.STORE_OBJECT_EDIT}:storeObjectId`} component={EditStoreObject} />
            <Route path={Routes.STORE_OBJECT_LIST} component={StoreObjectList} />
            <Route path={Routes.RESTAURANT_TYPE_CREATE} component={AddRestaurantType} />
            <Route path={Routes.RESTAURANT_TYPE_LIST} component={RestaurantTypeList} />
            <Route path={`${Routes.RESTAURANT_TYPE_EDIT}:restaurantTypeId`} component={EditRestaurantType} />
            <Route path={Routes.NEWS_CATEGORY_LIST} component={NewsCategoryList} />
            <Route path={Routes.NEWS_SOURCE_CREATE} component={AddNewsSource} />
            <Route path={`${Routes.NEWS_SOURCE_EDIT}:newsSourceId`} component={EditNewsSource} />
            <Route path={Routes.NEWS_SOURCE_LIST} component={NewsSourceList} />
            <Route path={Routes.REQUEST_LIST} component={RequestList} />

            <Route path={`${Routes.REQUEST_LIST_BY_CLIENT}:clientId`} component={RequestListByClient} />
            <Route exact path={Routes.HOME} component={Home} />
        </Switch>
    );
};


