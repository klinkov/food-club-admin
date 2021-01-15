import { combineReducers } from 'redux';
import newsSource from './newsSource';
import newsCategory from './newsCategory';
import storeObject from './storeObject';
import news from './news';
import dishType from './dishType';
import admin from './admin';
import brand from './brand';
import log from './log';
import client from './client';
import staticPage from './staticPage';
import request from './request';
import privacy from './privacy';
import notification from './notification';
import restaurantType from './restaurantType';

export default combineReducers({
    newsSource,
    newsCategory,
    request,
    storeObject,
    news,
    admin,
    brand,
    notification,
    privacy,
    client,
    staticPage,
    log,
    restaurantType,
    dishType
});
