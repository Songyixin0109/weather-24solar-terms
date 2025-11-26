apiKey = '548506cbb3784b4fba30a0931140c11c';
//更新时间
function updateTime() {
    var now = new Date();
    var hours = now.getHours().toString().padStart(2, '0');
    var minutes = now.getMinutes().toString().padStart(2, '0');
    document.getElementById("updatetime").textContent = hours + ':' + minutes;
}

// 当 DOM 加载完成后执行 updateTime 函数
document.addEventListener('DOMContentLoaded', function () {
    updateTime(); // 初始调用以显示当前时间
    setInterval(updateTime, 1000); // 每秒钟更新一次时间
});
//根据天气改变图标
function setWeatherPicture(weatherCondition, element) {
    switch (true) {
        case weatherCondition == 100 || weatherCondition == 150:
            element.src = './images/008-sun.png';
            break;
        case weatherCondition == 101 || weatherCondition == 102 || weatherCondition == 103 || weatherCondition == 151 || weatherCondition == 152 || weatherCondition == 153:
            element.src = './images/001-cloudy-day.png';
            break;
        case weatherCondition == 104:
            element.src = './images/011-cloudy.png';
            break;
        case weatherCondition >= 300 && weatherCondition < 400:
            if (weatherCondition == 302 || weatherCondition == 303 || weatherCondition == 304) {
                element.src = './images/004-thunderstorm.png';
                break;
            }
            else {
                element.src = './images/013-rain.png';
                break;
            }

        case weatherCondition >= 400 && weatherCondition < 500:
            element.src = './images/002-snowy.png';
            break;
        case weatherCondition >= 500 && weatherCondition < 516:
            if (weatherCondition == 500 || weatherCondition == 501 || weatherCondition == 509 || weatherCondition == 510 || weatherCondition == 514 || weatherCondition == 515) {
                element.src = './images/014-mist.png';
                break;
            }
            else {
                element.src = './images/012-haze.png';
                break;
            }

        default:
            element.src = './images/001-cloudy-day.png';
    }
}
function setWeatherClothPicture(weatherCondition, element) {
    switch (true) {
        case weatherCondition == 100 || weatherCondition == 150:
            element.src = './images/004-hat.png';
            break;
        case weatherCondition == 101 || weatherCondition == 102 || weatherCondition == 103 || weatherCondition == 151 || weatherCondition == 152 || weatherCondition == 153:
            element.src = './images/003-tshirt.png';
            break;
        case weatherCondition == 104:
            element.src = './images/002-coat.png';
            break;
        case weatherCondition >= 300 && weatherCondition < 400:
            if (weatherCondition == 302 || weatherCondition == 303 || weatherCondition == 304) {
                element.src = './images/001-umbrella.png';
                break;
            }
            else {
                element.src = './images/001-umbrella.png';
                break;
            }

        case weatherCondition >= 400 && weatherCondition < 500:
            element.src = './images/001-umbrella.png';
            break;
        case weatherCondition >= 500 && weatherCondition < 516:
            if (weatherCondition == 500 || weatherCondition == 501 || weatherCondition == 509 || weatherCondition == 510 || weatherCondition == 514 || weatherCondition == 515) {
                element.src = './images/001-umbrella.png';
                break;
            }
            else {
                element.src = './images/005-mask.png';
                break;
            }

        default:
            element.src = './images/003-tshirt.png';
    }
}
// 从 API 获取天气数据的函数
function fetchWeatherData(locationID) {
    var nowUrl = 'https://devapi.qweather.com/v7/weather/now?key=' + apiKey + '&location=' + locationID;
    var sevenDaysUrl = 'https://devapi.qweather.com/v7/weather/7d?key=' + apiKey + '&location=' + locationID;
    var hoursUrl = 'https://devapi.qweather.com/v7/weather/24h?key=' + apiKey + '&location=' + locationID;
    var lifesUrl = 'https://devapi.qweather.com/v7/indices/1d?key=' + apiKey + '&type=1,2,3,5' + '&location=' + locationID;
    fetch(nowUrl)
        .then(response => response.json())
        .then(data => {
            // 更新页面上的天气信息
            // const date = new Date(data.updateTime);
            // const formattedDate = date.toLocaleString();
            // document.querySelector('.updatetime').textContent = '更新时间：' + formattedDate;
            document.querySelector('.digit').textContent = data.now.temp;
            document.querySelector('.line1').textContent = data.now.text;
            document.querySelector('.tiganwendu').textContent = '体感温度：' + data.now.feelsLike + '°C';
            var pictureElement = document.getElementById('nowPic');
            var dresspictureElement = document.getElementById('clothPic');
            setWeatherClothPicture(data.now.icon, dresspictureElement);
            setWeatherPicture(data.now.icon, pictureElement);
            setBackgroundColor(data.now.icon);
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
        });
    fetch(sevenDaysUrl)
        .then(response => response.json())
        .then(data => {
            var dailyWeather = data.daily;
            document.querySelector('.summary').textContent = '今日天气：白天' + dailyWeather[0].textDay + '  夜间' + dailyWeather[0].textNight
            document.querySelector('.max').textContent = '最高气温 :' + dailyWeather[0].tempMax + '°C'
            document.querySelector('.min').textContent = '最低气温 :' + dailyWeather[0].tempMin + '°C';
            var days = document.querySelectorAll('.days li');
            for (var i = 0; i < dailyWeather.length && i < days.length; i++) {
                var forecast = dailyWeather[i];
                days[i].querySelector('.date').textContent = forecast.fxDate;
                days[i].querySelector('.weather').textContent = forecast.textDay;
                days[i].querySelector('.temperature').textContent = forecast.tempMax + '°C /' + forecast.tempMin + '°C';
                var pictureElement = document.getElementById('day' + (i + 1) + 'Pic');
                setWeatherPicture(forecast.iconDay, pictureElement);
            }
        });
    fetch(hoursUrl)
        .then(response => response.json())
        .then(data => {
            var hourlyWeather = data.hourly;
            var hours = document.querySelectorAll('.hours li');
            for (var i = 0; i < hourlyWeather.length && i < hours.length; i++) {
                var forecast = hourlyWeather[i];
                hours[i].querySelector('.weather').textContent = forecast.text;
                hours[i].querySelector('.temperature').textContent = forecast.temp + '°C';
                const date = new Date(forecast.fxTime);
                const formattedHour = date.getHours().toLocaleString() + " : 00";
                hours[i].querySelector('.time').textContent = formattedHour;
                var pictureElement = document.getElementById('hour' + (i + 1) + 'Pic');
                setWeatherPicture(forecast.icon, pictureElement);
                setWeatherPicture(forecast.iconDay, pictureElement);
            }
            if (weatherCondition == 101 || weatherCondition == 102 || weatherCondition == 103 || weatherCondition == 151 || weatherCondition == 152 || weatherCondition == 153) {
                createClouds();
            }
        });

    fetch(lifesUrl)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            var lifeData = data.daily;

            for (var i = 0; i < lifeData.length; i++) {
                if (lifeData[i].type == "1") {
                    document.querySelector('.exerciseIndex').textContent = '运动指数：' + lifeData[i].level;
                } else if (lifeData[i].type == "2") {
                    document.querySelector('.carWashIndex').textContent = '洗车指数：' + lifeData[i].level;
                    //level: "1"
                    //name: "洗车指数"
                    //text: "适宜洗车，未来持续两天无雨天气较好，适合擦洗汽车，蓝天白云、风和日丽将伴您的车子连日洁净。"
                } else if (lifeData[i].type == "3") {
                    document.querySelector('.clothingIndex').textContent = '穿衣指数：' + lifeData[i].level;
                } else if (lifeData[i].type == "5") {
                    document.querySelector('.UVIndex').textContent = '紫外线指数：' + lifeData[i].level;
                }
            }
        });

};

function fetchCityInfo(city) {
    locationUrl = 'https://geoapi.qweather.com/v2/city/lookup?location=' + city + '&key=' + apiKey;

    fetch(locationUrl)
        .then(response => response.json())
        .then(data => {
            var locationID = data.location[0].id;
            document.querySelector('.loc').textContent = '当前位置：' + data.location[0].name + ',' + data.location[0].adm1;
            fetchWeatherData(locationID);
        })
        .catch(error => {
            console.error('Error fetching city info:', error);
        });
}
// 页面加载完成后执行的函数
document.addEventListener('DOMContentLoaded', function () {
    fetchCityInfo("Shanghai");

    var input = document.querySelector('input[type="text"]');
    input.addEventListener('click', function () {
        input.value = '';
    });

    input.addEventListener('keypress', function (event) {
        if (event.keyCode === 13) {
            const city = input.value;
            fetchCityInfo(city);
        }
    });

    var button = document.getElementById('searchBtn');
    button.addEventListener('click', function () {
        const city = input.value;
        fetchCityInfo(city);
    });
});

//根据天气和时间改变背景颜色
function setBackgroundColor(weatherCondition) {
    const hours = new Date().getHours();
    let color1, color2, color3;

    if (weatherCondition == 100 || weatherCondition == 150) { // 晴天
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#191970'; // Midnight Blue
            color2 = '#000033';
            color3 = '#191970';
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#FFFAF0'; // Floral White
            color2 = '#FFD700'; // Gold
            color3 = '#FFA500'; // Orange
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#87CEEB'; // Sky Blue
            color2 = '#00BFFF'; // Deep Sky Blue
            color3 = '#1E90FF'; // Dodger Blue
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#87CEEB'; // Sky Blue
            color2 = '#00BFFF'; // Deep Sky Blue
            color3 = '#1E90FF'; // Dodger Blue
        } else { // 傍晚
            color1 = '#00257a'; // Midnight Blue
            color2 = '#1c2a4a'; // Very Dark Gray
            color3 = '#1C1C1C'; // Very Dark Gray
        }
    } else if (weatherCondition == 101 || weatherCondition == 102 || weatherCondition == 103 || weatherCondition == 151 || weatherCondition == 152 || weatherCondition == 153) { // 多云
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#2F4F4F'; // Dark Slate Gray
            color2 = '#696969'; // Dim Gray
            color3 = '#A9A9A9'; // Dark Gray
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#B0C4DE'; // Light Steel Blue
            color2 = '#778899'; // Light Slate Gray
            color3 = '#708090'; // Slate Gray
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#87AEBF'; // Light Slate Gray
            color2 = '#789AA1'; // Medium Slate Gray
            color3 = '#64787E'; // Dim Gray
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#87AEBF'; // Light Slate Gray
            color2 = '#789AA1'; // Medium Slate Gray
            color3 = '#64787E'; // Dim Gray
        } else { // 傍晚
            color1 = '#2F4F4F'; // Dark Slate Gray
            color2 = '#696969'; // Dim Gray
            color3 = '#A9A9A9'; // Dark Gray
        }
    } else if (weatherCondition == 104) { // 阴天
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#2C2C2C'; // Very Dark Gray
            color2 = '#4F4F4F'; // Dark Gray
            color3 = '#696969'; // Dim Gray
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#A9A9A9'; // Dark Gray
            color2 = '#B0C4DE'; // Light Steel Blue
            color3 = '#C0C0C0'; // Silver
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        } else { // 傍晚
            color1 = '#2C2C2C'; // Very Dark Gray
            color2 = '#4F4F4F'; // Dark Gray
            color3 = '#696969'; // Dim Gray
        }
    } else if (weatherCondition >= 300 && weatherCondition < 400) { // 下雨
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#1C1C1C'; // Very Dark Gray
            color2 = '#2F4F4F'; // Dark Slate Gray
            color3 = '#4F4F4F'; // Dark Gray
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#708090'; // Slate Gray
            color2 = '#87AEBF'; // Light Slate Gray
            color3 = '#A0A0A0'; // Gray
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#4F4F4F'; // Dark Gray
            color2 = '#708090'; // Slate Gray
            color3 = '#64787E'; // Dim Gray
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#4F4F4F'; // Dark Gray
            color2 = '#708090'; // Slate Gray
            color3 = '#64787E'; // Dim Gray
        } else { // 傍晚
            color1 = '#1C1C1C'; // Very Dark Gray
            color2 = '#2F4F4F'; // Dark Slate Gray
            color3 = '#4F4F4F'; // Dark Gray
        }
    } else if (weatherCondition >= 400 && weatherCondition < 500) { // 下雪
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#B0E0E6'; // Powder Blue
            color2 = '#ADD8E6'; // Light Blue
            color3 = '#87CEEB'; // Sky Blue
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#E0FFFF'; // Light Cyan
            color2 = '#FFFFFF'; // White
            color3 = '#F0F8FF'; // Alice Blue
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#FFFFFF'; // White
            color2 = '#E0FFFF'; // Light Cyan
            color3 = '#B0E0E6'; // Powder Blue
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#FFFFFF'; // White
            color2 = '#E0FFFF'; // Light Cyan
            color3 = '#B0E0E6'; // Powder Blue
        } else { // 傍晚
            color1 = '#B0E0E6'; // Powder Blue
            color2 = '#ADD8E6'; // Light Blue
            color3 = '#87CEEB'; // Sky Blue
        }
    } else if (weatherCondition >= 500 && weatherCondition < 516) { // 雾天
        if (hours >= 0 && hours < 6) { // 凌晨
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        } else if (hours >= 6 && hours < 12) { // 早上
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#B0C4DE'; // Light Steel Blue
        } else if (hours >= 12 && hours < 14) { // 中午
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#808080'; // Gray
        } else if (hours >= 14 && hours < 18) { // 下午
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#808080'; // Gray
        } else { // 傍晚
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        }
    } else {
        if (hours >= 0 && hours < 6) { // 未加载的凌晨
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        } else if (hours >= 6 && hours < 12) { // 未加载的早上
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#B0C4DE'; // Light Steel Blue
        } else if (hours >= 12 && hours < 14) { // 未加载的中午
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#808080'; // Gray
        } else if (hours >= 14 && hours < 18) { // 为加载的下午
            color1 = '#D3D3D3'; // Light Gray
            color2 = '#A9A9A9'; // Dark Gray
            color3 = '#808080'; // Gray
        } else { // 未加载的晚上
            color1 = '#696969'; // Dim Gray
            color2 = '#808080'; // Gray
            color3 = '#A9A9A9'; // Dark Gray
        }
    }
    document.body.style.background = `linear-gradient(to bottom, ${color1}, ${color2},${color3})`;
}

document.addEventListener('DOMContentLoaded', function() {
    const boxes = document.querySelectorAll('.box');

    boxes.forEach(box => {
        box.addEventListener('mouseenter', () => {
            // 鼠标悬停时，当前盒子放大到105%
            box.style.transform = 'scale(1.15)';

            // 鼠标悬停时，其他盒子缩小到95%
            boxes.forEach(otherBox => {
                if (otherBox !== box) {
                    otherBox.style.transform = 'scale(0.95)';
                }
            });
        });

        box.addEventListener('mouseleave', () => {
            // 鼠标离开时，所有盒子恢复原状
            boxes.forEach(restoreBox => {
                restoreBox.style.transform = 'scale(1)';
            });
        });
    });
});
// 创建云朵的函数
function createClouds() {
    // 确保页面上有一个id为weatherBackground的元素
    const weatherBackground = document.getElementById('weatherBackground');
    if (!weatherBackground) return;
  
    weatherBackground.style.position = 'relative'; // 确保背景是相对定位
  
    function createCloud() {
      const cloud = document.createElement('div');
      cloud.classList.add('cloud');
      cloud.style.position = 'absolute';
      cloud.style.left = Math.random() * 100 + '%'; // 随机生成云朵的初始水平位置
      cloud.style.bottom = '10%'; // 初始位置在视窗底部10%
      cloud.style.width = '200px'; // 云朵大小
      cloud.style.height = '100px'; // 云朵大小
      cloud.style.backgroundImage = 'url("images/cloud.jpg")'; // 云朵图片
      cloud.style.backgroundSize = 'cover';
  
      // 设置云朵的移动动画
      let animationDuration = Math.random() * 10 + 10; // 动画持续时间10到20秒
      cloud.style.animation = `moveCloud ${animationDuration}s linear infinite`;
  
      weatherBackground.appendChild(cloud);
    }
  
    // 创建多个云朵
    for (let i = 0; i < 10; i++) {
      createCloud();
    }
  }
  